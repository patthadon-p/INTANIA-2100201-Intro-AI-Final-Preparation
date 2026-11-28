# Week 13 · Sequence models

## Source and exam notes

- **Primary:** [Video transcript](./video_transcript.txt). **Supporting:** [Lecture slides](./lecture-slide.pdf). The lecture progresses from recurrent state through LSTM gates and encoder–decoder models to Transformer attention.
- **Study priority:** Trace a short recurrence, explain LSTM gates and teacher forcing, and read a small attention calculation. The final is four-choice, mostly in Thai, with no coding questions (student-reported). The Python task is optional practice in reading basic Python. How many questions come from this week is unknown.
- **Supplemental:** Rainfall, river-level, and pump-log examples are invented. The arithmetic illustrates what a model can do with sequence data.

## Start here

Two monitoring windows can have the same average rainfall and different orders of readings. One is rising just before the next water-level measurement, while the other is falling. A sequence model can use the order and earlier context to make a prediction.

After this lecture, you should be able to:

- Trace how a recurrent state changes at each time step.
- Explain how LSTM gates retain, update, and expose information.
- Describe an encoder–decoder and what teacher forcing changes during training.
- Identify a query, key, and value and compute a simple attention-weighted output.

## Core topics

<a id="w13-recurrence"></a>
### Repeat one update through the sequence

An **RNN** reads an input `x_t` and the previous hidden state `h_{t−1}`, then computes a new state `h_t`. The state is a learned summary of earlier information. Unrolling draws a copy of the update at each time step. Those copies share parameters. A model can make one decision after a whole sequence, such as classifying a pump run, or give an output per step, such as flagging time intervals.

During training through many steps, gradients can **vanish** or **explode**. Repeated small factors shrink the gradient reaching earlier steps. Repeated large factors can make it unstable. This makes some long-range dependencies difficult to learn in a basic recurrent network. **Sources:** `video_transcript.txt:1–212` and `video_transcript.txt:213–402`. `lecture-slide.pdf, pp. 2–12`.

<a id="w13-lstm"></a>
### Use gates to manage a longer-lived state

An **LSTM** has a cell state `c_t` and a hidden state `h_t`. The **forget gate** scales old cell content. The **input gate** scales a proposed addition. The **output gate** chooses how much of the current cell state contributes to the hidden state. Each gate value generally lies between 0 and 1 and acts element by element.

For a simple scalar sketch, `c_new = forget × c_old + input_gate × candidate` and `h_new = output_gate × tanh(c_new)`. The standard tanh candidate lies between −1 and 1. An output gate near zero can hide a cell’s content from the current hidden output while the cell retains it. The cell’s additive update can help gradient flow when the forget gate stays near one. **Sources:** `video_transcript.txt:403–819`, with the gate walkthrough around `video_transcript.txt:610–792`. `lecture-slide.pdf, pp. 13–24`.

<a id="w13-decoding"></a>
### Map an input sequence to an output sequence

In the recurrent **sequence-to-sequence** example, an encoder reads the input sequence and passes a representation to a decoder. The decoder produces outputs step by step, often from a start marker until it predicts an end marker. Output length can differ from input length. For example, a sequence of pump-log events could map to a shorter sequence of event labels.

During training, **teacher forcing** supplies the true previous target as the decoder’s next input. During ordinary generation, the true next sequence is unavailable, so the decoder uses its previous generated token. An early prediction error can then influence later steps. **Sources:** `video_transcript.txt:820–932` and `lecture-slide.pdf, pp. 25–29`.

<a id="w13-attention"></a>
### Let a position look back at useful information

A **query** represents what a position searches for. Each **key** is a matching description of an available position, and its **value** is the information that position contributes. For each allowed query–key pair, multiply matching entries and add the products. This is the dot product. Divide by `√d_k`, where `d_k` is the number of entries in the key, then apply Softmax across the allowed keys. Add the values weighted by those probabilities. This gives a separate output for each query. A larger weight gives its value a larger multiplier. The contribution depends on both the weight and the value.

In **self-attention**, queries, keys, and values come from the same sequence of representations. The lecture’s encoder–decoder **Transformer** also uses **cross-attention**: decoder queries attend to keys and values derived from the encoder outputs, which provide context for each input position. The captions sometimes call that context an encoder vector. The Transformer uses the encoder’s sequence of representations. **Optional:** Positional information supplies order, a causal mask stops the decoder from reading future targets, and multiple attention heads use separate learned projections which can capture different relationships. **Sources:** `video_transcript.txt:933–1196`, `video_transcript.txt:1197–1349`, and `video_transcript.txt:1350–1393`. `lecture-slide.pdf, pp. 30–43` and `lecture-slide.pdf, pp. 44–51`.

## Worked example

**Supplemental · Trace rainfall in order.** Start with `h = 0` and use the teaching rule `h ← 2h + x` at each step. For readings `[1, 2, 3]` the states are `1`, `2×1+2 = 4`, then `2×4+3 = 11`. The same rule and inputs in reverse order give `3, 8, 17`. The rule demonstrates order with easy arithmetic. A trained RNN would learn appropriate weights and usually apply a nonlinear transformation.

**Supplemental · Mix two earlier values.** A query `[1, 0]` compares a recent rainfall time with key `[2, 0]` and value `6`, and a routine time with key `[0, 2]` and value `2`. The dot products are `[2, 0]`; divide by `√2` to get about `[1.414, 0]`. Softmax across the two keys gives roughly `[0.804, 0.196]`. The weighted output is about `0.804×6 + 0.196×2 = 5.22`. The key scores determine the weights. The values determine what gets mixed.

## Practice

1. **Complete a recurrence in Python.** Trace `h ← 2h + x` from zero on `[1, 2, 3]` and `[3, 2, 1]`. Return the list of successive states for each input. [Answer](#answer-w13-recurrence-practice-1)
2. **Read the gates.** Old cell state is `4`, the forget gate is `0.5`, the candidate is `0.5`, and the input gate is `0.8`. Find the new cell state. What happens to the hidden output if the output gate is zero in this toy model? [Answer](#answer-w13-lstm-practice-1)
3. **Pick the decoder input.** The correct first label is “Rain” and the decoder predicts “Dry.” Which label goes in to the next step during teacher-forced training and which goes in during ordinary generation? [Answer](#answer-w13-decoding-practice-1)
4. **Read attention weights.** An attention head weights two scalar values `6` and `2` with probabilities `0.75` and `0.25`. What output is produced? What changes if you swap the two values while keeping the keys and query fixed? [Answer](#answer-w13-attention-practice-1)

**Common mistake:** Adding attention scores directly to the values. Scale the scores, apply Softmax, then use the resulting weights to mix the values.

## Slide activity

- **ID:** `w13-attention-activity-1`
- **Show:** The two earlier time windows from the attention example as cards. Display the current query and the two keys. Keep the values and weights hidden initially.
- **Ask:** Choose the better key match, then predict whether the output will be nearer to 6 or 2 once the values are shown.
- **Reveal:** The rainfall key gets about `0.804` of the weight. The output is about `5.22`. [Answer and explanation](#answer-w13-attention-activity-1)
- **Feedback:** “The key wins a stronger match but both allowed values contribute. Swapping values changes what is mixed even if the matching weights stay fixed.”

| ID | Show | Learner action | Reveal and feedback |
| --- | --- | --- | --- |
| `w13-recurrence-activity-2` | Three rain bars and a state timeline | Reorder the same readings, then step through the state update. | Total rain stays constant and the evolving state changes. Show `1, 4, 11` versus `3, 8, 17`. |
| `w13-recurrence-activity-3` | An unrolled RNN with a live gradient signal across several steps | Set a per-step multiplier to `0.5`, `1`, or `1.5`. | Animate repeated multiplication so learners can see decaying, steady, and growing signals in a toy chain. |
| `w13-lstm-activity-4` | An old cell amount, a candidate addition, and three gate sliders | Close one gate and predict what stays stored and what appears in the hidden output. | Display the cell state separately from the hidden output. Closing the output gate does not empty the cell. |
| `w13-decoding-activity-5` | A true event sequence and an imperfect generated sequence | Toggle teacher-forced and generated input, then step one token at a time. | Highlight which token gets fed back and show how the next prediction can diverge after an early error. |
| `w13-attention-activity-6` | A small attention heatmap with timestep labels on both axes | Click a query row and compare allowed and masked key positions in a decoder. | Future positions disappear from that row’s Softmax. The weights across the allowed positions still sum to one. |
| `w13-attention-activity-7` | The same three time windows with two precomputed attention heads | Switch between heads and compare matching patterns. | One toy head can favor a nearby reading and another a distant rainfall event. Explain that heads are learned and may show mixed patterns. |
| `w13-decoding-activity-8` | An encoder timeline and a decoder output card | Trace where the query, keys, and values originate in self-attention and cross-attention. | Highlight the input timeline for cross-attention keys and values and the decoder timeline for its query. |

## Answer key

<a id="answer-w13-recurrence-practice-1"></a>
**Complete a recurrence in Python.** Python 3, standard library only. Initialize the state inside the function so each sequence starts from zero.

```python
def trace_state(readings):
    state = 0
    history = []
    for value in readings:
        state = 2 * state + value
        history.append(state)
    return history


print(trace_state([1, 2, 3]))
print(trace_state([3, 2, 1]))
# Expected: "[1, 4, 11]\n[3, 8, 17]"
```

<a id="answer-w13-lstm-practice-1"></a>
**Read the gates.** The new cell state is `0.5×4 + 0.8×0.5 = 2.4`. With an output gate of zero in this simplified example, the hidden output is zero. The cell state is still 2.4.

<a id="answer-w13-decoding-practice-1"></a>
**Pick the decoder input.** Teacher-forced training feeds in “Rain.” Ordinary generation feeds in “Dry,” the decoder’s previous generated label.

<a id="answer-w13-attention-practice-1"></a>
**Read attention weights.** Initially `0.75×6 + 0.25×2 = 5`. With values swapped the output is `0.75×2 + 0.25×6 = 3`. The key scores and weights stay fixed in this controlled example.

<a id="answer-w13-attention-activity-1"></a>
**Attention reveal.** The query matches the first key more strongly. Softmax assigns it roughly 80% of the weight, pulling the weighted result toward 6.
