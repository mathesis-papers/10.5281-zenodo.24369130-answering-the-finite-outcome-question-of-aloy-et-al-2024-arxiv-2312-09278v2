# 构造、证明与适用范围

记 $\mathcal R_1^{\mathcal A}$ 为这样的概率族：每个结果对应一个次数至多为二的实三角多项式，且在每个实角度都非负、合计为一。记 $\mathcal Q_1^{\mathcal A}$ 为可写成 $p_a(\theta)=\operatorname{tr}(U_\theta\rho U_\theta^*E_a)$ 的概率族，其中 $\rho$ 是固定的迹为一的正半定矩阵，$(E_a)$ 是固定的 POVM。旋转 $U_\theta=\bigoplus_{j=-1}^{1}e^{ij\theta}I_{n_j}$ 中，各个频率的重数 $n_j$ 有限，可以为零。

::: {.theorem #three-or-more lean="D5/S3/Quantum/Measurement/RotationBoxes/SpinOneRotationBoxes.result" mathesis="collected:spin-one-rotation-boxes:2:s1" title="有限输出问题"}
若有限集合 $\mathcal A$ 至少有三个元素，则 $\mathcal Q_1^{\mathcal A}=\mathcal R_1^{\mathcal A}$。这一陈述允许任意有限的频率重数，并没有指定某个状态或维数。
:::

::: {.theorem #balanced-qutrit status="written-proof" proof="pf-balanced" doi="10.5281/zenodo.24369131" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/370" mathesis="collected:spin-one-rotation-boxes:2:s1" title="任意有限非空结果集都可用平衡的三能级纯态实现"}
对每个有限非空 $\mathcal A$，都有 $\mathcal Q_1^{\mathcal A}=\mathcal R_1^{\mathcal A}$。每组曲线都可在 $\mathbb C^3$ 中用 $U_\theta=\operatorname{diag}(e^{-i\theta},1,e^{i\theta})$、固定的 POVM 及纯态 $\psi\psi^*$ 实现，其中 $\psi=(\sqrt t,\sqrt{1-2t},\sqrt t)^T$，$0\le t\le1/2$。参数与测量都可依赖于所给的曲线。
:::

## 两个矩阵步骤

::: {.remark #scalar-gram mathesis="collected:spin-one-rotation-boxes:2:s2" title="用正半定矩阵表示单条曲线（引理 2）"}
任意次数至多为二的非负实三角多项式 $f$，都可写成 $q_Q(\theta)=v(\theta)^*Qv(\theta)$，其中 $Q$ 是 $3\times3$ 正半定矩阵。这是 Aloy 等人的引理 9 所用标量分解的二次情形；所钉的 Lean 证明内部也使用了这个精确步骤。

取最小值 $m=f(\alpha)$，记 $g(s)=f(\alpha+s)-m$ 的系数为 $C_0,C_1,S_1,C_2,S_2$。由 $g(0)=g'(0)=0$ 得 $C_1=-C_0-C_2$ 与 $S_1=-2S_2$。倍角公式给出 $g(s)=(1-\cos s)(a+b\cos s+c\sin s)$，其中 $a=C_0-C_2$、$b=-2C_2$、$c=-2S_2$。第二个因子在 $2\pi$ 的整数倍以外非负，再由连续性知处处非负，所以 $a\ge\sqrt{b^2+c^2}$。由特征值可知 $H=\tfrac12\begin{pmatrix}a&b-ic\\ b+ic&a\end{pmatrix}$ 正半定。令 $z=e^{is}$、$w=(1,z,z^2)^T$，用 $T$ 取两对相邻坐标的差，则 $Tw=(1-z)(1,z)^T$，从而 $g=w^*(T^*HT/2)w$。在首个对角元加回 $m$，按相位对角矩阵 $\operatorname{diag}(1,e^{-i\alpha},e^{-2i\alpha})$ 共轭移回原角度，最后去掉 $w$ 的公共相位，即得 $q_Q=f$。
:::

::: {.remark #diagonal-sum mathesis="collected:spin-one-rotation-boxes:2:s3" title="保持每条曲线不变而使矩阵之和对角化（引理 3）"}
设 $Q_a$ 正半定且 $\sum_a q_{Q_a}=1$。存在正半定矩阵 $B_a$，满足 $q_{B_a}=q_{Q_a}$ 且 $C=\sum_a B_a=\operatorname{diag}(c_0,c_1,c_2)$，其中 $c_j\ge0$、$\sum_j c_j=1$、$c_0=c_2$。所钉的 Lean 证明内部也使用了这个精确步骤。

记 $J$ 为倒序矩阵。由 $J\overline v=v$ 知 $Q$ 和 $JQ^TJ$ 在 $v$ 上的二次型相等。平均得到的 $B_a=(Q_a+JQ_a^TJ)/2$ 仍正半定。求和后有 $C_{01}=C_{12}$、$C_{00}=C_{22}$。在 $q_C=1$ 中，$e^{i\theta}$ 与 $e^{2i\theta}$ 的系数分别为 $C_{01}+C_{12}$ 与 $C_{02}$，都为零。再由厄米对称性，$C$ 为对角矩阵；常数项说明其迹为一。
:::

::: {.proof #pf-balanced}
把标量步骤和对角和步骤用于给定概率。令 $D=\sqrt C$，令 $M$ 在正权重坐标上取 $1/\sqrt{c_j}$，其余取零，并记 $P=DM=MD$。若 $c_j=0$，由非负性知每个 $(B_a)_{jj}$ 为零。两坐标主子式给出 $|(B_a)_{jk}|^2\le(B_a)_{jj}(B_a)_{kk}$，所以对应的整行整列都为零，即 $PB_aP=B_a$。

取 $E_a=MB_aM+(I-P)/|\mathcal A|$。各项正半定，总和为 $MCM+I-P=I$，且 $DE_aD=B_a$。对 $\psi=D(1,1,1)^T$，其范数平方为 $\operatorname{tr}C=1$，且 $U_\theta\psi=Dv(\theta)$，因此玻恩概率等于 $v^*DE_aDv=p_a(\theta)$。两个外侧对角元相等保证状态平衡，并包括 $t$ 的两个端点。反过来，任意允许的量子实现给出非负且合计为一的概率，展开迹只会出现 $j-k\in\{-2,-1,0,1,2\}$，故也属于一般旋转盒。参见[原文第 2 版](https://doi.org/10.5281/zenodo.24369131)第 3 节。
:::

## 哪些性质会随构造改变？

::: {.corollary #postprocessing status="written-proof" proof="pf-post" doi="10.5281/zenodo.24369131" source="Corollary 4" request="https://github.com/the-omega-institute/trureturing-requests/issues/371" mathesis="collected:spin-one-rotation-boxes:2:s4" title="随机重标结果"}
对有限结果做任意随机后处理时，可以沿用原有的纯态与旋转表示。
:::

::: {.proof #pf-post}
设 $K(b\mid a)\ge0$ 且 $\sum_bK(b\mid a)=1$。取 $F_b=\sum_aK(b\mid a)E_a$。由权重非负可知各项正半定，按列求和给出 $\sum_bF_b=I$，而迹的线性性给出新概率 $\sum_aK(b\mid a)p_a$。
:::

::: {.corollary #lower-spin status="written-proof" proof="pf-lower" doi="10.5281/zenodo.24369131" source="Corollary 5" request="https://github.com/the-omega-institute/trureturing-requests/issues/372" mathesis="collected:spin-one-rotation-boxes:2:s5" title="较低自旋可用固定态"}
对每个有限非空结果集，$\mathcal Q_0^{\mathcal A}=\mathcal R_0^{\mathcal A}$ 且 $\mathcal Q_{1/2}^{\mathcal A}=\mathcal R_{1/2}^{\mathcal A}$。这两个等式此前已由 Aloy 等人在定理 5 中证明，分别可用一维状态和固定的赤道量子比特实现。
:::

::: {.proof #pf-lower}
自旋零时用标量状态 $1$ 与常数效应 $c_a$。对单频情形，写 $p_a=c_a+u_a\cos\theta+v_a\sin\theta$。由非负性有 $c_a\ge\sqrt{u_a^2+v_a^2}$。以 $c_a$ 为两个对角元、以 $u_a-iv_a$ 为右上元的厄米效应正半定；由系数归一化知各效应之和为单位矩阵。配上状态 $(1,1)^T/\sqrt2$ 与方向相反的半角相位就得到 $p_a$。展开两种情形的迹可得反向包含。
:::

::: {.corollary #gram-feasibility status="written-proof" proof="pf-feasibility" doi="10.5281/zenodo.24369131" source="Corollary 6" request="https://github.com/the-omega-institute/trureturing-requests/issues/373" mathesis="collected:spin-one-rotation-boxes:2:s6" title="正半定 Gram 检验也能判定量子实现"}
对自旋一的有限非空结果集，Aloy 等人引理 10 和附录 B.2 中用于一般旋转盒的正半定 Gram 可行性条件，也刻画量子盒。
:::

::: {.proof #pf-feasibility}
只需为每个给定的傅里叶多项式找到正半定 Gram 矩阵，且所有多项式之和为一：倒序转置平均使矩阵之和对角化，再在正权重坐标上归一化，即可得到量子实现。反过来，展开量子实现的迹得到一族归一化的非负二次多项式，再按标量步骤构造正半定矩阵。在这个次数下，无需额外加入对角和可行性约束。
:::

::: {.corollary #dimension-three status="written-proof" proof="pf-dimension" doi="10.5281/zenodo.24369131" source="Corollary 7" request="https://github.com/the-omega-institute/trureturing-requests/issues/374" mathesis="collected:spin-one-rotation-boxes:2:s7" title="有些曲线至少需要三维"}
二元族 $p_+=1/2+(\cos\theta+\cos2\theta)/8$、$p_-=1-p_+$ 可在自旋一中实现，但不能用维数至多为二的自旋一频率表示实现。
:::

::: {.proof #pf-dimension}
两条曲线均在 $[1/4,3/4]$ 内且合计为一，所以适用上述构造。至多二维只容纳至多两个不同标签，故至多有一个正频率差。根据傅里叶系数的唯一性，给出的族同时具有两种谐波，矛盾。
:::

::: {.corollary #no-fixed-state status="written-proof" proof="pf-state" doi="10.5281/zenodo.24369131" source="Corollary 8" request="https://github.com/the-omega-institute/trureturing-requests/issues/375" mathesis="collected:spin-one-rotation-boxes:2:s8" title="不存在通用的固定态"}
在任何固定的有限自旋一表示中，都不存在仅靠更换 POVM 就能实现所有二元族的固定密度态。特别地，平衡态中的参数 $t$ 不是通用常数。
:::

::: {.proof #pf-state}
若一个效应实现 $(1+\cos2\theta)/2$，则在角度 $0$ 和 $\pi/2$ 的概率分别为 $1$ 和 $0$。这迫使密度态的每个正权重纯态分量 $\phi$ 落在效应的特征值一空间，而 $U_{\pi/2}\phi$ 落在核中。两者内积为零，其实部恰为中间频率分量的范数平方。所以各分量在中间轨道上都没有权重。同一状态的轨道无论改用什么效应，都只有零频和二次谐波，无法给出 $(1+\cos\theta)/2$。对平衡态而言，中间权重为零意味着 $t=1/2$。
:::

::: {.corollary #four-track-boundary status="written-proof" proof="pf-four" doi="10.5281/zenodo.24369131" source="Corollary 9" request="https://github.com/the-omega-institute/trureturing-requests/issues/376" mathesis="collected:spin-one-rotation-boxes:2:s9" title="四条轨道时，倒序平均不一定够用"}
在四维中，即使正半定 Gram 矩阵给出常数一，单靠倒序转置平均也未必能使它对角化。
:::

::: {.proof #pf-four}
在 $I_4/4$ 上加一个实对称矩阵，其相邻上对角元为 $1,-2,1$（下方取转置），再将所加矩阵乘以 $1/16$，得到 $C$。非对角元绝对值的最大行和为 $3/16$；由 $2|\overline{x_i}x_j|\le|x_i|^2+|x_j|^2$ 得 $x^*Cx\ge\|x\|^2/16$。对 $w=(1,e^{i\theta},e^{2i\theta},e^{3i\theta})^T$，因 $1-2+1=0$ 有 $w^*Cw=1$。但倒序转置并不改变 $C$，而 $C$ 并非对角矩阵。
:::

如想参与形式化，请先查看相应陈述所链接的请求，按[论文的贡献指南](https://github.com/mathesis-papers/spin-one-rotation-boxes/blob/11bf2586cb17e071f6fdc413d1dd55d0df301b9a/CONTRIBUTING.md)从自己的派生仓库发起范围明确的拉取请求，并引用同一条形式化请求。
