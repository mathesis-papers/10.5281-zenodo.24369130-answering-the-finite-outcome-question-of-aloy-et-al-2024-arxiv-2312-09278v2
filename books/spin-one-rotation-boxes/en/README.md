# Answering the finite-outcome question of Aloy et al. (2024), arXiv:2312.09278v2, end of §IV.B.3, p. 17: an extension of their binary spin-one theorem

## Can one dial drive three lights?

Turn a dial to an angle $\theta$. Each trial flashes red, green, or blue. The box is random, but at the same angle its odds always follow the same rule. Try this table:

| Light | Probability |
| --- | --- |
| Red | $\tfrac14(1+\cos\theta)$ |
| Green | $\tfrac14(1+\cos 2\theta)$ |
| Blue | $\tfrac12-\tfrac14(\cos\theta+\cos2\theta)$ |

Each of the first two rows is between zero and one half. Blue gets the remainder, so the three rows are nonnegative and add to one. At $0$ the odds are $(1/2,1/2,0)$; at $\pi/2$ they are $(1/4,0,3/4)$. Green repeats its cycle twice per turn. Red repeats only once. The question is whether **one quantum state and one measurement** can give all three curves at every angle, without changing the apparatus from row to row.

A spin-one rotation box allows only a constant and the sine and cosine waves at one and two cycles per turn. Why those waves? The three phase tracks of the quantum model carry labels $-1,0,1$. A probability compares pairs of tracks: subtracting their labels gives $0,\pm1,\pm2$. The two neighboring pairs both contribute to the one-cycle wave, whereas the end-to-end pair contributes to the two-cycle wave. That difference between two routes and one is what makes the proof work.

The general box condition asks only for the allowed waves, nonnegative odds and total probability one at every angle. A quantum box must do more: start from a fixed state, rotate the phases, and use one fixed measurement. A measurement with several outcomes is a list of positive matrices that add to the identity. Positivity guarantees a nonnegative reading from each matrix; the identity makes the readings add to one. Their standard name is a positive-operator-valued measure, or POVM.

## How to make the curves share a measurement

**Give each curve a matrix.** Write the three tracks as $v=(e^{-i\theta},1,e^{i\theta})^T$. A positive semidefinite matrix $Q$ is one with $x^*Qx\ge0$ for all complex vectors $x$. Its curve is $q_Q=v^*Qv$. Every allowed nonnegative curve has such a matrix. A way to see this is to shift the lowest point to zero angle and subtract its height. The remaining curve touches zero with zero slope. Double-angle formulas factor it into $1-\cos\theta$ times a nonnegative single-wave expression; that factorization gives a positive matrix. But the sum of the matrices can still have off-diagonal entries, even though its curve is the constant one.

**Make the two neighboring routes agree.** Average every matrix with its transpose read in reverse track order. Reversing and transposing together leave each curve unchanged. In the sum of the new matrices the two contributions to the first harmonic are now equal. They must also add to zero because the total curve is flat, so each vanishes. The second harmonic has only one contribution, which must vanish on its own. What remains is a diagonal matrix with entries $(t,1-2t,t)$: the outer entries agree by the same reversal symmetry.

**Turn the diagonal into a state and a measurement.** Use the square roots of the three diagonal entries as amplitudes. Divide the matrices by the corresponding square roots on both sides wherever they are positive. Their sum is now the identity on the occupied tracks. A track with zero weight is never visited by the rotated state, so distribute its part of the identity equally among the outcomes. No division by zero is needed, not even at $t=0$ or $t=1/2$.

::: {.film src="001-three-tracks"}
The same three-track argument, with English narration and Chinese and English subtitles.
:::

The construction works for every finite nonempty menu, including the singleton menu where the only probability is one. It does **not** pick the same state for every menu of curves. In fact two different binary experiments already show why there is no universal fixed state, even with extra copies of the frequency tracks. A separate binary example uses both harmonics and cannot fit into only two dimensions. And in four tracks the first harmonic has three routes: reversal can leave weights $1,-2,1$, which cancel without being individually zero. That shows a limit of the averaging argument, not a new higher-spin separation theorem.

## What was known, and what is checked

Aloy, Galley, Jones, Ludescher and Müller proved the binary spin-one equality in Theorem 6 of [their 2024 paper](https://doi.org/10.1007/s00220-024-05123-2). They asked about three or more outcomes at the end of §IV.B.3, p. 17, in [arXiv:2312.09278v2](https://arxiv.org/abs/2312.09278v2). Their Theorem 1 already gives a pure state in dimension $2J+1$ **when the correlations are quantum**; the missing step was to show that the general spin-one curves are quantum in the first place. The paper also credits the fixed-spectrum timeline characterization of Manos and coauthors: positivity with a diagonal sum describes the quantum model. The new step is showing that the diagonal sum can always be arranged at spin one.

The pinned public Lean theorem states equality for **three or more** outcomes. It does not state the full nonempty-outcome theorem with its balanced pure qutrit witness. The [proof and scope notes](construction.md) spell out both statements, the matrix calculation, and the limits of the construction.

::: {.slides src="overview"}
English seminar slides and speaker notes for the construction.
:::

**Source:** Haobo Ma and Wenlin Zhang, version 2, [manuscript and source files](https://doi.org/10.5281/zenodo.24369131), CC BY 4.0. The source title above is the recorded title of the paper.
