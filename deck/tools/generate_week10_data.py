"""Regenerate the offline Week 10 teaching fixture.

From the repository root, run `python -m pip install -r deck/tools/requirements-week10.txt`
in an authoring environment, then run `python deck/tools/generate_week10_data.py`.
"""

import json
import os
from importlib.metadata import version
from pathlib import Path

# Set native thread limits before importing numerical libraries.
for variable in ("OMP_NUM_THREADS", "OPENBLAS_NUM_THREADS", "MKL_NUM_THREADS", "BLIS_NUM_THREADS"):
    os.environ[variable] = "1"

import numpy as np
from scipy.cluster.hierarchy import cut_tree, linkage
from scipy.spatial.distance import cdist
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
from sklearn.manifold import TSNE
from threadpoolctl import threadpool_limits


FEATURES = (
    ("Conductivity", "µS/cm"),
    ("Turbidity", "NTU"),
    ("Temperature", "°C"),
    ("Dissolved oxygen", "mg/L"),
    ("pH", "unitless"),
    ("Nitrate", "mg/L"),
)
GROUP_SIZES = (270, 210, 150, 90)
SITE_SEED = 1041
STRESS_SEED = 1067
ARC_SIZES = (304, 164)
# These layouts start with comparable inertia and settle at different solutions.
STARTS = ((175, 69, 71, 556), (5, 14, 25, 38))
KMEANS_SEEDS = tuple(range(12))
KMEANS_ITERATIONS = 300
KMEANS_TOL = 1e-9
PERPLEXITIES = (5, 30, 60)
TSNE_SEEDS = (11, 29)
TSNE_ITERATIONS = 1250
NEIGHBOR_COUNT = 10
NEIGHBOR_SETTINGS = ("30-11", "30-29")
FIXTURE = Path(__file__).resolve().parents[1] / "src" / "weeks" / "week-10" / "data.json"


def standardize(points):
    mean = points.mean(axis=0)
    sd = points.std(axis=0, ddof=1)
    return (points - mean) / sd, mean, sd


def monitoring_profiles():
    rng = np.random.default_rng(SITE_SEED)
    centers = ((-1.35, -0.70), (1.25, -0.62), (-0.38, 1.00), (1.03, 1.02))
    spreads = ((0.55, 0.39), (0.57, 0.42), (1.02, 0.31), (0.38, 0.34))
    angles = (0.21, 0.24, -0.64, -0.25)
    other_centers = ((-0.72, 0.65, -0.25, -0.45),
                     (0.68, -0.69, 0.35, 0.20),
                     (-0.18, -0.05, -0.52, 0.38),
                     (0.55, 0.37, 0.40, 0.61))
    groups = []
    for size, center, spread, angle, other_center in zip(
        GROUP_SIZES, centers, spreads, angles, other_centers, strict=True
    ):
        cos_angle, sin_angle = np.cos(angle), np.sin(angle)
        rotation = np.array([[cos_angle, sin_angle], [-sin_angle, cos_angle]])
        xy = (rng.normal(size=(size, 2)) * spread) @ rotation + center
        x, y = xy.T
        temp_noise, oxygen_noise, ph_noise, nitrate_noise = rng.normal(size=(4, size))
        other_readings = np.column_stack((
            0.15 * x - 0.13 * y + 0.68 * temp_noise,
            -0.36 * temp_noise - 0.24 * y + 0.48 * oxygen_noise,
            0.19 * x + 0.26 * oxygen_noise + 0.53 * ph_noise,
            0.24 * x + 0.35 * y + 0.27 * ph_noise + 0.46 * nitrate_noise,
        )) + other_center
        groups.append(np.column_stack((xy, other_readings)))

    profiles = np.concatenate(groups)
    # Move a few observations toward the tails while preserving the group sizes.
    profiles[[5, 122, 333, 518, 654], :2] += [
        [-1.76, 0.26], [-0.38, -1.75], [1.80, -0.29], [-0.53, 1.93], [0.99, 1.48]
    ]
    profiles = profiles[rng.permutation(len(profiles))]
    raw = profiles * [140, 5, 2.4, 1.1, 0.31, 0.60] + [510, 14, 22.5, 7.8, 7.4, 2.2]
    return np.round(raw, 2)


def curved_points():
    rng = np.random.default_rng(STRESS_SEED)
    # The upper arc has more observations and a dense stretch near its right end.
    dense_count = 69
    upper_angles = np.concatenate((
        rng.uniform(0, np.pi, ARC_SIZES[0] - dense_count), rng.normal(0.61, 0.18, dense_count),
    ))
    lower_angles = rng.uniform(0, np.pi, ARC_SIZES[1])
    upper = np.column_stack((np.cos(upper_angles), np.sin(upper_angles)))
    upper += rng.normal(0, 0.040, upper.shape)
    lower = np.column_stack((1 - np.cos(lower_angles), 0.5 - np.sin(lower_angles)))
    lower += rng.normal(0, 0.040, lower.shape)
    bridge = np.column_stack((rng.normal(1, 0.021, 12), np.linspace(-0.43, -0.06, 12)))
    points, _, _ = standardize(np.concatenate((upper, lower, bridge)))
    # Fit directly on the same coordinates published in the fixture.
    bridge_indices = list(range(len(upper) + len(lower), len(points)))
    return np.round(points, 10), bridge_indices


def elbow_fits(points):
    fits = []
    for k in range(1, 11):
        starts = [("k-means++", seed) for seed in KMEANS_SEEDS]
        if fits:
            previous = fits[-1]["centers"]
            residuals = cdist(points, previous, metric="sqeuclidean").min(axis=1)
            warm_start = np.vstack((previous, points[residuals.argmax()]))
            starts.append((warm_start, KMEANS_SEEDS[0]))

        best = None
        for initial, seed in starts:
            model = KMeans(
                n_clusters=k, init=initial, n_init=1, random_state=seed,
                max_iter=KMEANS_ITERATIONS, tol=KMEANS_TOL, algorithm="lloyd",
            ).fit(points)
            if best is None or model.inertia_ < best.inertia_:
                best = model

        centers = np.round(best.cluster_centers_, 10)
        squared = cdist(points, centers, metric="sqeuclidean")
        labels = squared.argmin(axis=1)
        inertia = squared[np.arange(len(points)), labels].sum()
        if fits and inertia >= fits[-1]["inertia"]:
            raise ValueError(f"Elbow inertia did not decrease at k={k}")
        fits.append({"centers": centers.tolist(), "labels": labels.tolist(), "inertia": float(inertia)})
    return fits


def projections(z):
    pca = PCA(n_components=z.shape[1], svd_solver="full").fit(z)
    axes = {
        "components": np.round(pca.components_, 10).tolist(),
        "scores": np.round(pca.transform(z), 10).tolist(),
        "ratios": np.round(pca.explained_variance_ratio_, 10).tolist(),
    }
    maps = {}
    for perplexity in PERPLEXITIES:
        for seed in TSNE_SEEDS:
            model = TSNE(
                n_components=2, perplexity=perplexity, random_state=seed, init="random",
                max_iter=TSNE_ITERATIONS, n_jobs=1, method="barnes_hut", metric="euclidean",
                early_exaggeration=12, learning_rate="auto", angle=0.5,
            )
            embedding = model.fit_transform(z).astype(np.float64)
            maps[f"{perplexity}-{seed}"] = np.round(embedding, 8).tolist()
    return axes, maps


def nearest_neighbors(points):
    squared = cdist(points, points, metric="sqeuclidean")
    np.fill_diagonal(squared, np.inf)
    neighbors = np.argsort(squared, axis=1, kind="stable")[:, :NEIGHBOR_COUNT]
    return [set(row) for row in neighbors]


def neighbor_examples(z, maps):
    original = nearest_neighbors(z)
    left, right = (nearest_neighbors(maps[key]) for key in NEIGHBOR_SETTINGS)
    counts = [
        (len(a & b), len(source & a), len(source & b))
        for source, a, b in zip(original, left, right, strict=True)
    ]
    indices = range(len(counts))

    def stable_order(index):
        across_maps, from_original_left, from_original_right = counts[index]
        return -across_maps, -min(from_original_left, from_original_right), index

    def fragile_order(index):
        across_maps, from_original_left, from_original_right = counts[index]
        difference = abs(from_original_left - from_original_right)
        return difference < 3, across_maps, -difference, index

    examples = {"stable": min(indices, key=stable_order), "fragile": min(indices, key=fragile_order)}
    scores = {}
    for label, index in examples.items():
        across_maps, from_original_left, from_original_right = counts[index]
        scores[label] = {
            "betweenEmbeddings": across_maps / NEIGHBOR_COUNT,
            "fromOriginal": {
                NEIGHBOR_SETTINGS[0]: from_original_left / NEIGHBOR_COUNT,
                NEIGHBOR_SETTINGS[1]: from_original_right / NEIGHBOR_COUNT,
            },
        }
    return examples, scores


def make_fixture():
    raw = monitoring_profiles()
    z, mean, sd = standardize(raw)
    stress, bridge = curved_points()
    pca, tsne = projections(z)
    examples, scores = neighbor_examples(z, tsne)
    return {
        "features": [{"name": name, "unit": unit} for name, unit in FEATURES],
        "sites": [{"id": f"W{index:03d}", "raw": row} for index, row in enumerate(raw.tolist(), 1)],
        "mean": mean.tolist(),
        "sd": sd.tolist(),
        "stress": stress.tolist(),
        "bridge": bridge,
        "starts": STARTS,
        "elbow": {"sites": elbow_fits(z[:, :2]), "stress": elbow_fits(stress)},
        "siteCutLabels": cut_tree(linkage(z[:, :2], method="complete"), n_clusters=4).ravel().tolist(),
        "trees": {
            method: linkage(stress, method=method, metric="euclidean").tolist()
            for method in ("single", "complete", "average")
        },
        "pca": pca,
        "tsne": tsne,
        "examples": examples,
        "metadata": {
            "synthetic": True,
            "siteSeed": SITE_SEED,
            "stressSeed": STRESS_SEED,
            "siteGroupSizes": GROUP_SIZES,
            "stressGroupSizes": [*ARC_SIZES, len(bridge)],
            "standardization": "Subtract the feature mean and divide by the sample standard deviation (ddof=1).",
            "versions": {
                package: version(package)
                for package in ("numpy", "scipy", "scikit-learn", "joblib", "threadpoolctl", "cloudpickle")
            },
            "threads": 1,
            "kmeans": {
                "algorithm": "lloyd", "initialization": "k-means++", "seeds": KMEANS_SEEDS,
                "maxIter": KMEANS_ITERATIONS, "tol": KMEANS_TOL,
                "warmStart": "Previous winning centers plus the site farthest from its nearest center.",
            },
            "tsne": {
                "initialization": "random", "method": "barnes_hut", "metric": "euclidean",
                "maxIter": TSNE_ITERATIONS, "perplexities": PERPLEXITIES, "seeds": TSNE_SEEDS,
                "earlyExaggeration": 12, "learningRate": "auto", "angle": 0.5,
            },
            "neighbors": {
                "count": NEIGHBOR_COUNT,
                "settings": NEIGHBOR_SETTINGS,
                "measure": "Euclidean 10-neighbor intersection size divided by 10, excluding the selected site.",
                "selection": (
                    "For the stable site, maximize shared neighbors across maps, then maximize the lower of "
                    "the two original-space overlaps. For the fragile site, prefer a difference of at least "
                    "three neighbors in original-space overlap, then minimize shared neighbors across maps. "
                    "Break remaining ties by the greatest difference in original-space overlap for the "
                    "fragile site and the lowest site index for both sites."
                ),
                "scores": scores,
            },
        },
    }


def main():
    with threadpool_limits(limits=1):
        fixture = make_fixture()
    content = json.dumps(fixture, ensure_ascii=False, allow_nan=False, separators=(",", ":"))
    FIXTURE.write_text(content + "\n", encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
