# Week 11 · Dense neural networks

## Source and exam notes

- **Primary:** [Video transcript](./video_transcript.txt). **Supporting:** [Lecture slides](./lecture-slide.pdf). The lecture closes with a satellite and air-quality modelling lab and a dense-layer parameter count. The automated captions garble some of the example numbers. Use the layer dimensions and count one bias per neuron to reproduce the arithmetic. **Source:** `video_transcript.txt:595–649` and `video_transcript.txt:783–807`.
- **Lecturer-stated:** The neural network and CNN portion is theory only, with concepts and computations on architectures, loss, training, regularization, input and output dimensions, parameters, and receptive fields. See the [Week 12 exam slide](../week-12-cnn/lecture-slide.pdf#page=75) and the [Week 12 exam discussion](../week-12-cnn/video_transcript.txt), lines 624–630.
- **Supplemental:** The inputs, weights, and study questions here use small, invented examples. They do not estimate actual air quality or reproduce the lab dataset.

## Start here

Suppose you want to estimate a particulate reading using weather observations and a satellite feature. A simple model starts with weighted inputs. A neural network can combine several such calculations and use nonlinear transformations to express patterns that a single straight-line model cannot capture.

After this lecture, you should be able to:

- Compute a dense layer by hand and count its trainable parameters.
- Explain why an activation matters and when to use Softmax.
- Match a loss function to a prediction task.
- Distinguish forward pass, backpropagation, optimizer update, and validation.

## Core topics

<a id="w11-dense"></a>
### Follow the numbers through the layer

A **dense** or **fully connected** layer connects every input to every output neuron. Each neuron computes a weighted sum plus a **bias** and applies an **activation** if one is specified. With a column-vector input, use `z = W x + b` and `a = activation(z)`. For `n_in` inputs and `n_out` neurons, `W` has shape `n_out × n_in` and `b` has `n_out` entries. For biased neurons the parameter count is `n_out × (n_in + 1)`. The output has `n_out` components per sample. Processing ten samples repeats the same calculation with the same weights.

Stacking layers that only apply weighted sums and biases collapses into one affine map. Activations such as **ReLU** `max(0, z)` introduce nonlinearity. The lecture also shows sigmoid and tanh. A hidden layer learns intermediate features, while the output layer is chosen to match the task. **Sources:** `video_transcript.txt:118–269` and `video_transcript.txt:783–807`. `lecture-slide.pdf, pp. 18–30`.

<a id="w11-loss"></a>
### Convert outputs into predictions and measure error

Raw class scores are **logits**. For one choice among exclusive classes, **Softmax** gives `pᵢ = exp(zᵢ) / Σⱼ exp(zⱼ)`. The probabilities sum to one and the class with the greatest logit still has the greatest probability.

- **Classification:** For one true label, cross-entropy loss is `−ln(p_true)`. Confident correct predictions have smaller loss. For example, if the true class has probability `0.8`, loss is about `0.223` using natural log.
- **Regression:** For a numerical target, each squared error is `(prediction − target)²`. Averaging those errors gives **mean squared error** (MSE). **Terminology note:** Slide 34 pairs “Sum of squared errors” with “MSE.” A sum (SSE) and a mean (MSE) differ by the number of terms averaged. Follow the reduction the problem specifies.

**Sources:** `video_transcript.txt:254–269` and `video_transcript.txt:282–353`. `lecture-slide.pdf, pp. 29–34`.

<a id="w11-training"></a>
### Train, validate, and control overfitting

1. A **forward pass** computes outputs and a loss using the current parameters.
2. **Backpropagation** computes how loss changes with each parameter by passing gradients backward through the layer operations. It uses the chain rule.
3. The **optimizer** turns gradients into updates. Basic gradient descent gives `w_new = w − learning_rate × gradient`. The learning rate sets step size. Mini-batch updates estimate a gradient from a subset of the training set.
4. **Validation** tracks performance on data held out from fitting. When training loss is still falling and validation loss starts rising, use validation to select a checkpoint or adjust training. Keep the test set for evaluation after these choices.

**Regularization** can limit how closely the model fits training quirks. L1 adds a penalty on the sum of absolute weights and can encourage zeros. L2 adds a penalty on squared weights. **Dropout** randomly drops activations during training and uses the full network at evaluation under the usual dropout convention. **Optional:** The lab transcript follows a weather and satellite data workflow, a time-based data split, and a PyTorch training loop. **Sources:** `video_transcript.txt:350–446`, `video_transcript.txt:458–587`, and `video_transcript.txt:670–856`. `lecture-slide.pdf, pp. 35–57` and `lecture-slide.pdf, pp. 62–64`.

## Worked example

**Supplemental · One dense pass.** Use three toy inputs `x = [2, 1, 3]`. They stand for scaled wind, humidity, and a satellite feature.

| Neuron | Weights | Bias | Weighted sum plus bias | ReLU output |
| --- | --- | ---: | --- | ---: |
| 1 | `[1, −1, 1]` | 1 | `2 − 1 + 3 + 1 = 5` | 5 |
| 2 | `[−1, 2, 0]` | −2 | `−2 + 2 + 0 − 2 = −2` | 0 |

There are two outputs, `[5, 0]`. Six weights and two biases give eight trainable parameters. The zero activation of neuron 2 for this sample does not remove its parameters.

## Practice

1. **Forward pass and count.** In the worked example, use `x = [1, 2, 0]` instead. Find each preactivation, each ReLU output, and the total parameter count. [Answer](#answer-w11-dense-practice-1)
2. **Choose a loss.** Pick a loss for predicting a numeric air-quality reading and another for selecting one air-quality band. Then compare cross-entropy for true-class probabilities `0.8` and `0.2`. [Answer](#answer-w11-loss-practice-1)
3. **One update.** The current weight is `2`, its loss gradient is `+3`, and the learning rate is `0.1`. Find the next weight. [Answer](#answer-w11-training-practice-1)
4. **Read two curves.** Training losses over three epochs are `[0.8, 0.6, 0.4]`. Validation losses are `[0.9, 0.7, 0.85]`. Which checkpoint would you keep from these three, and why? [Answer](#answer-w11-training-practice-2)

**Common mistake:** Counting only weights. Write “weights per neuron + one bias” before multiplying by the number of neurons.

## Slide activity

- **ID:** `w11-dense-activity-1`
- **Show:** The three worked-example inputs and two output neurons. Label every edge with its weight and show the bias on a separate tile.
- **Ask:** Predict a ReLU output and the total number of adjustable values. Then click each incoming edge to reveal its contribution.
- **Reveal:** The two preactivations are `[5, −2]`, ReLU gives `[5, 0]`, and the layer has eight parameters. [Answer and explanation](#answer-w11-dense-activity-1)
- **Feedback:** “ReLU zeroes the output of a negative preactivation. The neuron still has its weights and bias.”

| ID | Show | Learner action | Reveal and feedback |
| --- | --- | --- | --- |
| `w11-dense-activity-2` | One neuron with two feature sliders and an output curve | Change an input, weight, or bias before predicting the sign of the preactivation. | Highlight each product and the bias separately. Switch among ReLU, sigmoid, and tanh to show different output responses. |
| `w11-dense-activity-3` | A 2D classification plot and two stacked affine layers | Toggle hidden activation. | Show how two affine layers still make one affine map and how a nonlinear hidden layer can bend a boundary. |
| `w11-loss-activity-4` | Three logits with corresponding probability bars | Raise one logit or add the same constant to all logits. | Softmax responds to relative scores. Adding a common constant leaves the probabilities and ranking unchanged. |
| `w11-loss-activity-5` | Two correct classifications with different confidence levels | Guess which prediction incurs more cross-entropy when the true class is fixed. | Reveal `−ln(p_true)` and why equal accuracy can hide different loss. |
| `w11-training-activity-6` | A one-parameter loss curve and a learning-rate slider | Take several gradient steps from the same starting point. | Contrast slow convergence, fast progress, and overshooting. Show the gradient arrow and update arrow in opposite directions. |
| `w11-training-activity-7` | Precomputed training and validation curves | Click the checkpoint you would keep. | Reveal the selected validation metric and show why the last checkpoint is not automatically the best. |
| `w11-training-activity-8` | A tiny network with active nodes and a mode selector | Step through a seeded dropout mask in Train mode and switch to Evaluate. | Highlight which activations are temporarily zero and why the chosen mode matters. |

## Answer key

<a id="answer-w11-dense-practice-1"></a>
**Forward pass and count.** The preactivations are `1−2+0+1 = 0` and `−1+4+0−2 = 1`. ReLU gives `[0, 1]`. The layer still has `(3+1)×2 = 8` parameters.

<a id="answer-w11-loss-practice-1"></a>
**Choose a loss.** Squared error for the numeric reading and cross-entropy for a mutually exclusive band. The two cross-entropy values are approximately `0.223` and `1.609`, respectively.

<a id="answer-w11-training-practice-1"></a>
**One update.** `2 − 0.1×3 = 1.7`.

<a id="answer-w11-training-practice-2"></a>
**Read two curves.** Keep epoch 2 under the stated validation loss criterion. Training loss is lower at epoch 3 while validation loss is higher.

<a id="answer-w11-dense-activity-1"></a>
**Network reveal.** Count three incoming weights and one bias for each neuron. The preactivations follow the weighted sums in the worked-example table. ReLU maps the negative one to zero.
