# The construction and its limits

Let $\mathcal R_1^{\mathcal A}$ consist of real trigonometric polynomials of degree at most two, one per outcome, nonnegative and summing to one at every real angle. Let $\mathcal Q_1^{\mathcal A}$ consist of families obtained by $p_a(\theta)=\operatorname{tr}(U_\theta\rho U_\theta^*E_a)$ with one positive trace-one state $\rho$ and a fixed POVM $(E_a)$. The rotation is $U_\theta=\bigoplus_{j=-1}^{1}e^{ij\theta}I_{n_j}$ with finite, possibly zero, multiplicities $n_j$.

::: {.theorem #three-or-more lean="D5/S3/Quantum/Measurement/RotationBoxes/SpinOneRotationBoxes.result" mathesis="collected:spin-one-rotation-boxes:2:s1" title="The finite-outcome question"}
For every finite $\mathcal A$ with at least three elements, $\mathcal Q_1^{\mathcal A}=\mathcal R_1^{\mathcal A}$. This statement permits arbitrary finite multiplicities; it does not specify a particular state or dimension.
:::

::: {.theorem #balanced-qutrit status="written-proof" proof="pf-balanced" doi="10.5281/zenodo.24369131" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/370" mathesis="collected:spin-one-rotation-boxes:2:s1" title="A balanced pure qutrit for every nonempty outcome set"}
For every finite nonempty $\mathcal A$, $\mathcal Q_1^{\mathcal A}=\mathcal R_1^{\mathcal A}$. Every family has a realization on $\mathbb C^3$ with $U_\theta=\operatorname{diag}(e^{-i\theta},1,e^{i\theta})$, a fixed POVM, and pure state $\psi\psi^*$, where $\psi=(\sqrt{t},\sqrt{1-2t},\sqrt{t})^T$ for some $0\le t\le1/2$. Both the parameter and the POVM may depend on the family.
:::

## The two matrix steps

::: {.remark #scalar-gram mathesis="collected:spin-one-rotation-boxes:2:s2" title="A positive matrix for one curve (Lemma 2)"}
Every nonnegative real trigonometric polynomial $f$ of degree at most two is $q_Q(\theta)=v(\theta)^*Qv(\theta)$ for some positive semidefinite $3\times3$ matrix $Q$. This is the degree-two case of the scalar factorization used by Aloy et al. (Lemma 9). The pinned Lean development uses this exact step internally.

Choose a minimum $m=f(\alpha)$ and write $g(s)=f(\alpha+s)-m$ with coefficients $C_0,C_1,S_1,C_2,S_2$. The conditions $g(0)=g'(0)=0$ give $C_1=-C_0-C_2$ and $S_1=-2S_2$. Double-angle formulas yield $g(s)=(1-\cos s)(a+b\cos s+c\sin s)$ where $a=C_0-C_2$, $b=-2C_2$, $c=-2S_2$. The second factor is nonnegative away from multiples of $2\pi$ and by continuity at those points too; hence $a\ge\sqrt{b^2+c^2}$. The Hermitian matrix $H=\tfrac12\begin{pmatrix}a&b-ic\\ b+ic&a\end{pmatrix}$ is positive semidefinite by its eigenvalues. For $z=e^{is}$ and $w=(1,z,z^2)^T$, let $T$ take consecutive differences. Then $Tw=(1-z)(1,z)^T$ and $g=w^*(T^*HT/2)w$. Add $m$ to the first diagonal entry, shift back by conjugating with the phase diagonal $\operatorname{diag}(1,e^{-i\alpha},e^{-2i\alpha})$, and remove the common phase from $w$ to get $q_Q=f$.
:::

::: {.remark #diagonal-sum mathesis="collected:spin-one-rotation-boxes:2:s3" title="A diagonal sum without changing any curve (Lemma 3)"}
For positive semidefinite $Q_a$ with $\sum_a q_{Q_a}=1$, there are positive semidefinite $B_a$ with $q_{B_a}=q_{Q_a}$ and $C=\sum_a B_a=\operatorname{diag}(c_0,c_1,c_2)$, with $c_j\ge0$, $\sum_j c_j=1$, $c_0=c_2$. The pinned Lean development uses this exact step internally.

For the reversal matrix $J$, $J\overline v=v$, so $Q$ and $JQ^TJ$ have the same quadratic form on $v$. The average $B_a=(Q_a+JQ_a^TJ)/2$ is still positive semidefinite. The sum $C$ has $C_{01}=C_{12}$ and $C_{00}=C_{22}$. The coefficients of $e^{i\theta}$ and $e^{2i\theta}$ in $q_C=1$ are respectively $C_{01}+C_{12}$ and $C_{02}$, hence both zero. Hermitian symmetry now makes $C$ diagonal and the constant coefficient gives trace one.
:::

::: {.proof #pf-balanced}
Apply the scalar and diagonal-sum steps to the probabilities. Put $D=\sqrt C$ and let $M$ have entries $1/\sqrt{c_j}$ on positive coordinates and zero elsewhere. Write $P=DM=MD$. If $c_j=0$, all $(B_a)_{jj}$ vanish, by nonnegativity. The two-coordinate minor inequality $|(B_a)_{jk}|^2\le (B_a)_{jj}(B_a)_{kk}$ then forces the entire row and column to vanish. Thus $PB_aP=B_a$.

Take $E_a=MB_aM+(I-P)/|\mathcal A|$. The effects are positive, sum to $MCM+I-P=I$, and satisfy $DE_aD=B_a$. For $\psi=D(1,1,1)^T$, the squared norm is $\operatorname{tr}C=1$, and $U_\theta\psi=Dv(\theta)$. Its Born probability is therefore $v^*DE_aDv=p_a(\theta)$. Equal outer diagonal entries give the balanced state, including either endpoint of $t$. Conversely an arbitrary permitted quantum realization has nonnegative probabilities summing to one, and expanding the trace gives only differences $j-k\in\{-2,-1,0,1,2\}$. This gives the reverse inclusion. See §III of the [version 2 manuscript](https://doi.org/10.5281/zenodo.24369131).
:::

## What changes, and what does not

::: {.corollary #postprocessing status="written-proof" proof="pf-post" doi="10.5281/zenodo.24369131" source="Corollary 4" request="https://github.com/the-omega-institute/trureturing-requests/issues/371" mathesis="collected:spin-one-rotation-boxes:2:s4" title="Randomly relabel the outcomes"}
Every stochastic postprocessing of the finite outcomes can use the original pure state and rotation representation.
:::

::: {.proof #pf-post}
If $K(b\mid a)\ge0$ and $\sum_b K(b\mid a)=1$, use $F_b=\sum_a K(b\mid a) E_a$. Positivity follows from the nonnegative weights, the column sums give $\sum_bF_b=I$, and trace linearity gives the required new probabilities $\sum_a K(b\mid a)p_a$.
:::

::: {.corollary #lower-spin status="written-proof" proof="pf-lower" doi="10.5281/zenodo.24369131" source="Corollary 5" request="https://github.com/the-omega-institute/trureturing-requests/issues/372" mathesis="collected:spin-one-rotation-boxes:2:s5" title="At lower spin, fixed states suffice"}
For every finite nonempty menu, $\mathcal Q_0^{\mathcal A}=\mathcal R_0^{\mathcal A}$ and $\mathcal Q_{1/2}^{\mathcal A}=\mathcal R_{1/2}^{\mathcal A}$. These are prior results of Aloy et al. (Theorem 5), realized in dimension one and by a fixed equatorial qubit, respectively.
:::

::: {.proof #pf-lower}
Use the scalar state $1$ and the constant effects $c_a$ at spin zero. For one harmonic, write $p_a=c_a+u_a\cos\theta+v_a\sin\theta$. Nonnegativity gives $c_a\ge\sqrt{u_a^2+v_a^2}$. The $2\times 2$ effect with diagonals $c_a$ and upper-right $u_a-iv_a$ is positive; the sum of effects is the identity by normalization of the Fourier coefficients. The state $(1,1)^T/\sqrt2$ and opposite half-angle phases give $p_a$. Expanding the trace in each case gives the reverse inclusion.
:::

::: {.corollary #gram-feasibility status="written-proof" proof="pf-feasibility" doi="10.5281/zenodo.24369131" source="Corollary 6" request="https://github.com/the-omega-institute/trureturing-requests/issues/373" mathesis="collected:spin-one-rotation-boxes:2:s6" title="The positive-Gram test is also a quantum test"}
For finite nonempty spin-one outcome sets, the positive-Gram feasibility conditions of Aloy et al. (Lemma 10 and Appendix B.2) characterize quantum boxes as well as general rotation boxes.
:::

::: {.proof #pf-feasibility}
One positive Gram matrix per prescribed Fourier polynomial with the polynomials summing to one is enough: the reversal average makes the sum diagonal and the support normalization realizes the family. In the other direction, the trace expansion gives a normalized nonnegative degree-two family and the scalar step supplies feasible positive matrices. No extra diagonal-sum feasibility condition is needed in this degree.
:::

::: {.corollary #dimension-three status="written-proof" proof="pf-dimension" doi="10.5281/zenodo.24369131" source="Corollary 7" request="https://github.com/the-omega-institute/trureturing-requests/issues/374" mathesis="collected:spin-one-rotation-boxes:2:s7" title="Dimension three can be necessary"}
The binary family $p_+=1/2+(\cos\theta+\cos2\theta)/8$, $p_-=1-p_+$ can be realized at spin one, but not in dimension at most two with the spin-one frequency labels.
:::

::: {.proof #pf-dimension}
Both curves lie in $[1/4,3/4]$ and sum to one, so the construction applies. Dimension at most two allows at most two distinct labels and hence at most one positive frequency difference. The displayed family has both harmonics by Fourier uniqueness.
:::

::: {.corollary #no-fixed-state status="written-proof" proof="pf-state" doi="10.5281/zenodo.24369131" source="Corollary 8" request="https://github.com/the-omega-institute/trureturing-requests/issues/375" mathesis="collected:spin-one-rotation-boxes:2:s8" title="No universal fixed state"}
In any fixed finite spin-one representation, no single density state realizes every binary family by varying only the POVM. In particular the balanced-state parameter $t$ cannot be universal.
:::

::: {.proof #pf-state}
If an effect realizes $(1+\cos 2\theta)/2$, then its values $1$ at $0$ and $0$ at $\pi/2$ force each positive-weight pure component $\phi$ of the density matrix into the effect's eigenvalue-one space, while $U_{\pi/2}\phi$ is in its kernel. The inner product of these vectors is zero; its real part is exactly the squared norm on the middle-frequency track. Every component therefore has zero middle weight. The same orbit can have only the zero and second harmonics for any new effect, so cannot give $(1+\cos\theta)/2$. For the balanced state zero middle weight means $t=1/2$.
:::

::: {.corollary #four-track-boundary status="written-proof" proof="pf-four" doi="10.5281/zenodo.24369131" source="Corollary 9" request="https://github.com/the-omega-institute/trureturing-requests/issues/376" mathesis="collected:spin-one-rotation-boxes:2:s9" title="Four tracks can defeat reversal averaging"}
In dimension four a positive normalized Gram matrix need not become diagonal under reversal-transpose averaging alone.
:::

::: {.proof #pf-four}
Choose $C=I_4/4$ plus a real symmetric matrix with entries $1,-2,1$ on the neighboring upper diagonal (and its transpose), scaled by $1/16$. The largest off-diagonal absolute row sum is $3/16$; the bound $2|\overline{x_i}x_j|\le|x_i|^2+|x_j|^2$ gives $x^*Cx\ge\|x\|^2/16$. For $w=(1,e^{i\theta},e^{2i\theta},e^{3i\theta})^T$, $w^*Cw=1$ since $1-2+1=0$. Reversal and transpose fix $C$, and $C$ is not diagonal.
:::

To contribute, start with a request attached to the statement you want to formalize. Follow the [paper's contribution guide](https://github.com/mathesis-papers/spin-one-rotation-boxes/blob/11bf2586cb17e071f6fdc413d1dd55d0df301b9a/CONTRIBUTING.md) and reference that same request in a focused pull request from your own fork.
