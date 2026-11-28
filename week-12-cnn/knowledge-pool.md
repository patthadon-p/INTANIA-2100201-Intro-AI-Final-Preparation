# Week 12 · Convolutional neural networks

## Source and exam notes

- **Primary:** [Video transcript](./video_transcript.txt). **Supporting:** [Lecture slides](./lecture-slide.pdf). The slides clarify channel counts and geometry where the captions mishear terms or numbers.
- **Lecturer-stated:** The neural network and CNN portion has no coding questions. Prepare for architecture, loss, training, regularization, and calculations of input and output size, parameter count, and receptive field. The scope is the lecturer’s own portion. **Sources:** `video_transcript.txt:624–630` and `lecture-slide.pdf, p. 75`.
- **Supplemental:** The map values, filter weights, and activities below are invented for teaching. A filter response in this example is a geometric pattern score.

## Start here

Imagine using drone images to flag patches that could contain plastic debris along a canal bank. A useful clue, such as a sharp edge, could be anywhere in the image. A CNN can apply the same small detector across the image while keeping a map of where it responded.

After this lecture, you should be able to:

- Compute a filter response and explain why weights can be reused across positions.
- Track height, width, and channels through convolution and pooling.
- Count trainable weights and biases in a convolution layer.
- Trace a receptive field through stacked layers and explain the role of key architecture choices.

## Core topics

<a id="w12-convolution"></a>
### A filter looks at a small window

Put a **filter** or **kernel** over a local window, multiply matching entries, sum the products across spatial positions and input channels, and add one bias if the filter uses one. Reuse those weights at the next position. The responses from one filter form one **feature map**. Different filters can learn to respond to different patterns. This multiply-and-sum operation uses the kernel as drawn in the lecture, the convention commonly called convolution in CNNs.

**Stride** is how far the window advances. **Padding** extends the border, often with zeros. For a standard convolution without dilation, with window width `K`, input width `D`, symmetric padding `P` per side, and stride `S`:

`D_out = floor((D + 2P − K)/S) + 1`

Apply the formula separately to height and width. Use `H × W × C` here. For a standard convolution with `F` filters, output channels are `F`. Each filter spans all `C_in` input channels. The parameter count with one bias per filter is `F × (K_h × K_w × C_in + 1)`. Apply the weights at many positions while counting each learned weight once. **Sources:** `video_transcript.txt:28–57` and `video_transcript.txt:75–129`. `lecture-slide.pdf, pp. 3–9` and `lecture-slide.pdf, pp. 14–23`.

<a id="w12-pooling-and-field"></a>
### Pooling reduces the grid; receptive field measures coverage

**Max pooling** returns the largest value in each feature-map window. **Average pooling** returns its mean. Ordinary spatial pooling works independently on each channel and has no trainable weights. Follow the specified window, stride, and padding to count outputs.

The **theoretical receptive field** is the input region that can affect a particular activation. With two `3 × 3` convolutions at stride 1, one second-layer output sees a `3 × 3` block in the preceding map, and the union of those input windows covers `5 × 5` in the original grid away from padding boundaries.

**Optional shortcut:** Per axis, start with receptive field `r = 1` and spacing between outputs on the input grid `j = 1`. For each layer of kernel size `K` and stride `S` without dilation, update `r ← r + (K−1)j`, then `j ← jS`. Zero padding affects which positions are in bounds. **Sources:** `video_transcript.txt:57–74` and `video_transcript.txt:130–154`. `lecture-slide.pdf, pp. 10–13` and `lecture-slide.pdf, p. 24`.

<a id="w12-architectures"></a>
### Put the operations together

A common layout is convolution then ReLU, optional pooling, and more feature extraction before a classifier. Flattening reshapes values for a dense head and does not add weights. **Batch normalization** acts on intermediate activations, typically using mini-batch statistics during training and accumulated estimates at evaluation. It can help optimization and can have a regularizing effect. **Transfer learning** starts from model weights learned on another task and adapts the output head or fine-tunes some or all layers. The lecture illustrates a railway-image task; canal images are our teaching analogue.

| Lecture idea | Takeaway |
| --- | --- |
| `1 × 1` convolution | Mix channels at each position. With stride 1 and no padding it preserves height and width while changing channel count to the number of filters. |
| Inception-style paths | Use several filter paths to represent patterns at different scales. |
| Residual connection | Add an input or projected shortcut to the output of a block. It gives information and gradients a more direct route. |
| Optional · Depthwise separable convolution | Filter channels separately, then mix channels with a `1 × 1` convolution. The lecture’s Xception example illustrates this. |

**Sources:** `video_transcript.txt:160–221`, `video_transcript.txt:240–314`, `video_transcript.txt:357–450`, and `video_transcript.txt:490–579`. `lecture-slide.pdf, pp. 25–30`, `lecture-slide.pdf, pp. 36–44`, and `lecture-slide.pdf, pp. 56–67`.

## Worked example

**Supplemental · Count outputs and parameters on a map.** Use a `5 × 5 × 1` image, two `3 × 3` filters, stride 2, zero padding of 1 per side, and one bias per filter.

1. Each spatial dimension becomes `floor((5 + 2×1 − 3)/2) + 1 = 3`.
2. Two filters give two maps. The output shape is `3 × 3 × 2`.
3. Each filter has `3×3×1` weights and one bias. Two filters give `2×(9+1) = 20` parameters.
4. A max-pool layer with a `2 × 2` window and stride 1 without padding would give `2 × 2 × 2`. It adds no weights.

For a single filter response, consider an in-bounds patch with rows `[1, 2, 0]`, `[0, 3, 1]`, `[2, 1, 0]`. Use a left-to-right contrast filter with rows `[0, 0, 0]`, `[−1, 0, 1]`, `[0, 0, 0]` and bias `0`. The two nonzero filter weights give `−1×0 + 1×1 = 1`.

## Practice

1. **Shape and count.** A `7 × 7 × 3` image goes into four `3 × 3` filters with stride 2, symmetric padding 1, and one bias per filter. Give the output shape and trainable parameter count. [Answer](#answer-w12-convolution-practice-1)
2. **Pool once.** What do max pooling and average pooling return from a window with values `[1, 6; 3, 2]`? [Answer](#answer-w12-pooling-and-field-practice-1)
3. **Trace backwards.** Two `3 × 3` convolutions stack without dilation. The first has stride 2 and the second stride 1. What is the receptive field span along one input axis for an interior output? [Answer](#answer-w12-pooling-and-field-practice-2)
4. **Reuse a model.** Your toy canal dataset is small. Which part of a pretrained classifier would you change if it predicts the wrong label set, and what would you check before adopting it? [Answer](#answer-w12-architectures-practice-1)

**Common mistake:** Using the number of output pixels to count learned weights. Write input channels, output channels, and “weights per filter” as separate lines.

## Slide activity

- **ID:** `w12-convolution-activity-1`
- **Show:** The `5 × 5` grid with its padded border, one visible `3 × 3` filter, and a second filter tab. Draw an initially empty output grid.
- **Ask:** Step the filter through stride-2 positions and predict the output grid size and number of maps. Use the patch from the worked example for one multiply-and-sum reveal.
- **Reveal:** There are three valid starts along each axis and two filter maps. The layer produces `3 × 3 × 2` with 20 trainable parameters. [Answer and explanation](#answer-w12-convolution-activity-1)
- **Feedback:** “One filter fills one whole map. The same nine weights and one bias are reused at every position.”

| ID | Show | Learner action | Reveal and feedback |
| --- | --- | --- | --- |
| `w12-convolution-activity-2` | A canal-bank edge in a tiny synthetic pixel grid | Slide a signed filter to a new location with arrow keys. | Dot-product contributions light up under the window. The same detector responds when the edge moves. |
| `w12-convolution-activity-3` | A grid with selectable padding and stride | Predict output size before changing either control. | Draw every valid start and stop the footprint when the next position would overrun the padded input. |
| `w12-convolution-activity-4` | Three image channels and four filters | Add input channels or filters and guess which dimension changes. | Input channels increase each filter’s depth and its parameters. The number of filters determines output channels. |
| `w12-pooling-and-field-activity-5` | A feature map with one strong peak | Compare max pooling and average pooling on the same windows. | For `[0, 0; 0, 8]`, max gives `8` and average gives `2`. Each produces a single value for the window. |
| `w12-pooling-and-field-activity-6` | Two convolution layers with clickable output cells | Select one output and trace its input-colored dependency footprint. | Reveal why two `3 × 3` layers give `5 × 5` with stride 1. Toggle the first layer’s stride to see the footprint expand to `7 × 7`. |
| `w12-architectures-activity-7` | A small stack of map channels at one pixel | Change the weights of a `1 × 1` filter and a second output filter. | Show that each filter mixes channels locally and adds an output map without changing grid size at stride 1. |
| `w12-architectures-activity-8` | Two same-shaped paths around a residual block | Trace both paths and predict where they combine. | Reveal elementwise addition and show why an identity shortcut needs compatible shapes. |
| `w12-architectures-activity-9` | A pretrained feature extractor and two possible output heads | Choose which parts to replace, freeze, or fine-tune for a small canal-image dataset. | Compare sample validation outcomes for toy domain shifts. A matching head still needs target-domain validation. |

## Answer key

<a id="answer-w12-convolution-practice-1"></a>
**Shape and count.** Each side is `floor((7+2−3)/2)+1 = 4`. Output is `4 × 4 × 4`. Parameter count is `4×(3×3×3+1) = 112`.

<a id="answer-w12-pooling-and-field-practice-1"></a>
**Pool once.** Max is `6`; average is `(1+6+3+2)/4 = 3`. Both operations are fixed.

<a id="answer-w12-pooling-and-field-practice-2"></a>
**Trace backwards.** First layer gives `r = 3` and `j = 2`. The second gives `r = 3 + (3−1)×2 = 7`. Its neighboring first-layer activations are spaced two input positions apart.

<a id="answer-w12-architectures-practice-1"></a>
**Reuse a model.** Replace the output head for the canal labels. Compare a frozen backbone and selective fine-tuning on held-out canal images, including different locations or conditions if those define your target use.

<a id="answer-w12-convolution-activity-1"></a>
**Sliding-window reveal.** In the padded width of 7, window starts are 0, 2, and 4. Each of the two filters creates one `3 × 3` map. Count ten adjustable values per filter.
