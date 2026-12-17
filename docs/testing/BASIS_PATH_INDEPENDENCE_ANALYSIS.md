# CFG edge-vector basis validation

Generated from the five checked-in Mermaid CFGs. Exceptional exits represented in each graph are merged with normal exits into one synthetic terminal. Dashed helper-call exception annotations are omitted from intraprocedural graphs. Edge vectors count edge traversals; exact Gaussian elimination over the rational numbers establishes independence.

| Method | N | E | E−N+2 | Candidate paths | Exact rank |
|---|---:|---:|---:|---:|---:|
| `PricingEngine.price` | 60 | 86 | 28 | 28 | 28 |
| `CardValidator.isLuhnValid` | 20 | 26 | 8 | 8 | 8 |
| `CardValidator.detectBrand` | 26 | 40 | 16 | 16 | 16 |
| `RunLengthCodec.encode` | 18 | 24 | 8 | 8 | 8 |
| `RunLengthCodec.decode` | 23 | 33 | 12 | 12 | 12 |

The path generator creates one entry-to-exit path through each reachable edge, deduplicates identical edge sequences, assigns a sparse edge-traversal vector, and runs exact rational row reduction. This validates the structural CFG dimension and one independent structural basis. Generated candidates are graph-theoretic: a candidate can violate source predicates and be infeasible. The companion execution trace matrix separately verifies source-level feasibility and JUnit witness execution.

## `PricingEngine.price`

Matrix: 28 candidate path rows × 86 CFG edge columns; exact rank 28 = V(G) 28.

| Path ID | CFG node sequence | CFG edge IDs / labels |
|---|---|---|
| PE-01 | `00→01→04→EXIT` | `e00:00→01 (unlabeled) · e01:01→04 (yes) · e85:04→EXIT (unlabeled)` |
| PE-02 | `00→01→02→04→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e03:02→04 (yes) · e85:04→EXIT (unlabeled)` |
| PE-03 | `00→01→02→03→04→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e05:03→04 (yes) · e85:04→EXIT (unlabeled)` |
| PE-04 | `00→01→02→03→05→06→07→08→04→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e10:07→08 (yes) · e11:08→04 (yes) · e85:04→EXIT (unlabeled)` |
| PE-05 | `00→01→02→03→05→06→07→18→25→26→27→34→61→35→36→42→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e09:07→18 (no) · e34:18→25 (unlabeled) · e35:25→26 (yes) · e36:26→27 (yes) · e43:27→34 (unlabeled) · e46:34→61 (yes) · e48:61→35 (unlabeled) · e51:35→36 (yes) · e62:36→42 (other) · e63:42→EXIT (unlabeled)` |
| PE-06 | `00→01→02→03→05→06→07→08→09→04→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e10:07→08 (yes) · e12:08→09 (no) · e13:09→04 (yes) · e85:04→EXIT (unlabeled)` |
| PE-07 | `00→01→02→03→05→06→07→08→09→10→04→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e10:07→08 (yes) · e12:08→09 (no) · e14:09→10 (no) · e15:10→04 (yes) · e85:04→EXIT (unlabeled)` |
| PE-08 | `00→01→02→03→05→06→07→08→09→10→11→12→15→20→21→23→24→07→08→04→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e10:07→08 (yes) · e12:08→09 (no) · e14:09→10 (no) · e16:10→11 (no) · e17:11→12 (unlabeled) · e18:12→15 (yes) · e24:15→20 (unlabeled) · e28:20→21 (unlabeled) · e29:21→23 (yes) · e32:23→24 (unlabeled) · e33:24→07 (unlabeled) · e10:07→08 (yes) · e11:08→04 (yes) · e85:04→EXIT (unlabeled)` |
| PE-09 | `00→01→02→03→05→06→07→08→09→10→11→12→13→16→20→21→23→24→07→08→04→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e10:07→08 (yes) · e12:08→09 (no) · e14:09→10 (no) · e16:10→11 (no) · e17:11→12 (unlabeled) · e19:12→13 (no) · e20:13→16 (yes) · e25:16→20 (unlabeled) · e28:20→21 (unlabeled) · e29:21→23 (yes) · e32:23→24 (unlabeled) · e33:24→07 (unlabeled) · e10:07→08 (yes) · e11:08→04 (yes) · e85:04→EXIT (unlabeled)` |
| PE-10 | `00→01→02→03→05→06→07→08→09→10→11→12→13→14→17→20→21→23→24→07→08→04→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e10:07→08 (yes) · e12:08→09 (no) · e14:09→10 (no) · e16:10→11 (no) · e17:11→12 (unlabeled) · e19:12→13 (no) · e21:13→14 (no) · e22:14→17 (yes) · e26:17→20 (unlabeled) · e28:20→21 (unlabeled) · e29:21→23 (yes) · e32:23→24 (unlabeled) · e33:24→07 (unlabeled) · e10:07→08 (yes) · e11:08→04 (yes) · e85:04→EXIT (unlabeled)` |
| PE-11 | `00→01→02→03→05→06→07→08→09→10→11→12→13→14→19→20→21→23→24→07→08→04→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e10:07→08 (yes) · e12:08→09 (no) · e14:09→10 (no) · e16:10→11 (no) · e17:11→12 (unlabeled) · e19:12→13 (no) · e21:13→14 (no) · e23:14→19 (no) · e27:19→20 (unlabeled) · e28:20→21 (unlabeled) · e29:21→23 (yes) · e32:23→24 (unlabeled) · e33:24→07 (unlabeled) · e10:07→08 (yes) · e11:08→04 (yes) · e85:04→EXIT (unlabeled)` |
| PE-12 | `00→01→02→03→05→06→07→08→09→10→11→12→15→20→21→22→24→07→08→04→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e10:07→08 (yes) · e12:08→09 (no) · e14:09→10 (no) · e16:10→11 (no) · e17:11→12 (unlabeled) · e18:12→15 (yes) · e24:15→20 (unlabeled) · e28:20→21 (unlabeled) · e30:21→22 (no) · e31:22→24 (unlabeled) · e33:24→07 (unlabeled) · e10:07→08 (yes) · e11:08→04 (yes) · e85:04→EXIT (unlabeled)` |
| PE-13 | `00→01→02→03→05→06→07→18→25→26→30→33→34→61→35→36→42→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e09:07→18 (no) · e34:18→25 (unlabeled) · e35:25→26 (yes) · e37:26→30 (no) · e42:30→33 (no) · e45:33→34 (unlabeled) · e46:34→61 (yes) · e48:61→35 (unlabeled) · e51:35→36 (yes) · e62:36→42 (other) · e63:42→EXIT (unlabeled)` |
| PE-14 | `00→01→02→03→05→06→07→18→25→30→33→34→61→35→36→42→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e09:07→18 (no) · e34:18→25 (unlabeled) · e38:25→30 (no) · e42:30→33 (no) · e45:33→34 (unlabeled) · e46:34→61 (yes) · e48:61→35 (unlabeled) · e51:35→36 (yes) · e62:36→42 (other) · e63:42→EXIT (unlabeled)` |
| PE-15 | `00→01→02→03→05→06→07→18→25→30→31→32→34→61→35→36→42→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e09:07→18 (no) · e34:18→25 (unlabeled) · e38:25→30 (no) · e39:30→31 (yes) · e40:31→32 (yes) · e44:32→34 (unlabeled) · e46:34→61 (yes) · e48:61→35 (unlabeled) · e51:35→36 (yes) · e62:36→42 (other) · e63:42→EXIT (unlabeled)` |
| PE-16 | `00→01→02→03→05→06→07→18→25→30→31→33→34→61→35→36→42→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e09:07→18 (no) · e34:18→25 (unlabeled) · e38:25→30 (no) · e39:30→31 (yes) · e41:31→33 (no) · e45:33→34 (unlabeled) · e46:34→61 (yes) · e48:61→35 (unlabeled) · e51:35→36 (yes) · e62:36→42 (other) · e63:42→EXIT (unlabeled)` |
| PE-17 | `00→01→02→03→05→06→07→18→25→26→27→34→62→35→36→42→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e09:07→18 (no) · e34:18→25 (unlabeled) · e35:25→26 (yes) · e36:26→27 (yes) · e43:27→34 (unlabeled) · e47:34→62 (no) · e49:62→35 (unlabeled) · e51:35→36 (yes) · e62:36→42 (other) · e63:42→EXIT (unlabeled)` |
| PE-18 | `00→01→02→03→05→06→07→18→25→26→27→34→61→35→43→44→45→46→48→49→52→59→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e09:07→18 (no) · e34:18→25 (unlabeled) · e35:25→26 (yes) · e36:26→27 (yes) · e43:27→34 (unlabeled) · e46:34→61 (yes) · e48:61→35 (unlabeled) · e50:35→43 (no) · e64:43→44 (unlabeled) · e65:44→45 (unlabeled) · e66:45→46 (yes) · e68:46→48 (unlabeled) · e70:48→49 (unlabeled) · e71:49→52 (yes) · e79:52→59 (unlabeled) · e84:59→EXIT (unlabeled)` |
| PE-19 | `00→01→02→03→05→06→07→18→25→26→27→34→61→35→36→37→43→44→45→46→48→49→52→59→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e09:07→18 (no) · e34:18→25 (unlabeled) · e35:25→26 (yes) · e36:26→27 (yes) · e43:27→34 (unlabeled) · e46:34→61 (yes) · e48:61→35 (unlabeled) · e51:35→36 (yes) · e52:36→37 (SAVE10) · e54:37→43 (no) · e64:43→44 (unlabeled) · e65:44→45 (unlabeled) · e66:45→46 (yes) · e68:46→48 (unlabeled) · e70:48→49 (unlabeled) · e71:49→52 (yes) · e79:52→59 (unlabeled) · e84:59→EXIT (unlabeled)` |
| PE-20 | `00→01→02→03→05→06→07→18→25→26→27→34→61→35→36→37→38→43→44→45→46→48→49→52→59→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e09:07→18 (no) · e34:18→25 (unlabeled) · e35:25→26 (yes) · e36:26→27 (yes) · e43:27→34 (unlabeled) · e46:34→61 (yes) · e48:61→35 (unlabeled) · e51:35→36 (yes) · e52:36→37 (SAVE10) · e53:37→38 (yes) · e55:38→43 (unlabeled) · e64:43→44 (unlabeled) · e65:44→45 (unlabeled) · e66:45→46 (yes) · e68:46→48 (unlabeled) · e70:48→49 (unlabeled) · e71:49→52 (yes) · e79:52→59 (unlabeled) · e84:59→EXIT (unlabeled)` |
| PE-21 | `00→01→02→03→05→06→07→18→25→26→27→34→61→35→36→39→43→44→45→46→48→49→52→59→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e09:07→18 (no) · e34:18→25 (unlabeled) · e35:25→26 (yes) · e36:26→27 (yes) · e43:27→34 (unlabeled) · e46:34→61 (yes) · e48:61→35 (unlabeled) · e51:35→36 (yes) · e56:36→39 (PCT20) · e58:39→43 (no) · e64:43→44 (unlabeled) · e65:44→45 (unlabeled) · e66:45→46 (yes) · e68:46→48 (unlabeled) · e70:48→49 (unlabeled) · e71:49→52 (yes) · e79:52→59 (unlabeled) · e84:59→EXIT (unlabeled)` |
| PE-22 | `00→01→02→03→05→06→07→18→25→26→27→34→61→35→36→39→40→43→44→45→46→48→49→52→59→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e09:07→18 (no) · e34:18→25 (unlabeled) · e35:25→26 (yes) · e36:26→27 (yes) · e43:27→34 (unlabeled) · e46:34→61 (yes) · e48:61→35 (unlabeled) · e51:35→36 (yes) · e56:36→39 (PCT20) · e57:39→40 (yes) · e59:40→43 (unlabeled) · e64:43→44 (unlabeled) · e65:44→45 (unlabeled) · e66:45→46 (yes) · e68:46→48 (unlabeled) · e70:48→49 (unlabeled) · e71:49→52 (yes) · e79:52→59 (unlabeled) · e84:59→EXIT (unlabeled)` |
| PE-23 | `00→01→02→03→05→06→07→18→25→26→27→34→61→35→36→41→43→44→45→46→48→49→52→59→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e09:07→18 (no) · e34:18→25 (unlabeled) · e35:25→26 (yes) · e36:26→27 (yes) · e43:27→34 (unlabeled) · e46:34→61 (yes) · e48:61→35 (unlabeled) · e51:35→36 (yes) · e60:36→41 (FREESHIP) · e61:41→43 (unlabeled) · e64:43→44 (unlabeled) · e65:44→45 (unlabeled) · e66:45→46 (yes) · e68:46→48 (unlabeled) · e70:48→49 (unlabeled) · e71:49→52 (yes) · e79:52→59 (unlabeled) · e84:59→EXIT (unlabeled)` |
| PE-24 | `00→01→02→03→05→06→07→18→25→26→27→34→61→35→43→44→45→47→48→49→52→59→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e09:07→18 (no) · e34:18→25 (unlabeled) · e35:25→26 (yes) · e36:26→27 (yes) · e43:27→34 (unlabeled) · e46:34→61 (yes) · e48:61→35 (unlabeled) · e50:35→43 (no) · e64:43→44 (unlabeled) · e65:44→45 (unlabeled) · e67:45→47 (no) · e69:47→48 (unlabeled) · e70:48→49 (unlabeled) · e71:49→52 (yes) · e79:52→59 (unlabeled) · e84:59→EXIT (unlabeled)` |
| PE-25 | `00→01→02→03→05→06→07→18→25→26→27→34→61→35→43→44→45→46→48→49→51→53→54→59→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e09:07→18 (no) · e34:18→25 (unlabeled) · e35:25→26 (yes) · e36:26→27 (yes) · e43:27→34 (unlabeled) · e46:34→61 (yes) · e48:61→35 (unlabeled) · e50:35→43 (no) · e64:43→44 (unlabeled) · e65:44→45 (unlabeled) · e66:45→46 (yes) · e68:46→48 (unlabeled) · e70:48→49 (unlabeled) · e72:49→51 (no) · e73:51→53 (yes) · e74:53→54 (yes) · e80:54→59 (unlabeled) · e84:59→EXIT (unlabeled)` |
| PE-26 | `00→01→02→03→05→06→07→18→25→26→27→34→61→35→43→44→45→46→48→49→51→53→55→59→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e09:07→18 (no) · e34:18→25 (unlabeled) · e35:25→26 (yes) · e36:26→27 (yes) · e43:27→34 (unlabeled) · e46:34→61 (yes) · e48:61→35 (unlabeled) · e50:35→43 (no) · e64:43→44 (unlabeled) · e65:44→45 (unlabeled) · e66:45→46 (yes) · e68:46→48 (unlabeled) · e70:48→49 (unlabeled) · e72:49→51 (no) · e73:51→53 (yes) · e75:53→55 (no) · e81:55→59 (unlabeled) · e84:59→EXIT (unlabeled)` |
| PE-27 | `00→01→02→03→05→06→07→18→25→26→27→34→61→35→43→44→45→46→48→49→51→56→57→59→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e09:07→18 (no) · e34:18→25 (unlabeled) · e35:25→26 (yes) · e36:26→27 (yes) · e43:27→34 (unlabeled) · e46:34→61 (yes) · e48:61→35 (unlabeled) · e50:35→43 (no) · e64:43→44 (unlabeled) · e65:44→45 (unlabeled) · e66:45→46 (yes) · e68:46→48 (unlabeled) · e70:48→49 (unlabeled) · e72:49→51 (no) · e76:51→56 (no) · e77:56→57 (yes) · e82:57→59 (unlabeled) · e84:59→EXIT (unlabeled)` |
| PE-28 | `00→01→02→03→05→06→07→18→25→26→27→34→61→35→43→44→45→46→48→49→51→56→58→59→EXIT` | `e00:00→01 (unlabeled) · e02:01→02 (no) · e04:02→03 (no) · e06:03→05 (no) · e07:05→06 (unlabeled) · e08:06→07 (unlabeled) · e09:07→18 (no) · e34:18→25 (unlabeled) · e35:25→26 (yes) · e36:26→27 (yes) · e43:27→34 (unlabeled) · e46:34→61 (yes) · e48:61→35 (unlabeled) · e50:35→43 (no) · e64:43→44 (unlabeled) · e65:44→45 (unlabeled) · e66:45→46 (yes) · e68:46→48 (unlabeled) · e70:48→49 (unlabeled) · e72:49→51 (no) · e76:51→56 (no) · e78:56→58 (no) · e83:58→59 (unlabeled) · e84:59→EXIT (unlabeled)` |

## `CardValidator.isLuhnValid`

Matrix: 8 candidate path rows × 26 CFG edge columns; exact rank 8 = V(G) 8.

| Path ID | CFG node sequence | CFG edge IDs / labels |
|---|---|---|
| LU-01 | `00→01→02→19→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e02:02→19 (yes) · e25:19→EXIT (unlabeled)` |
| LU-02 | `00→01→02→03→04→17→18→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e05:04→17 (no) · e22:17→18 (yes) · e24:18→EXIT (unlabeled)` |
| LU-03 | `00→01→02→03→04→05→19→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e06:04→05 (yes) · e07:05→19 (yes) · e25:19→EXIT (unlabeled)` |
| LU-04 | `00→01→02→03→04→05→22→19→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e06:04→05 (yes) · e08:05→22 (no) · e09:22→19 (yes) · e25:19→EXIT (unlabeled)` |
| LU-05 | `00→01→02→03→04→05→22→06→07→12→13→14→04→17→18→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e06:04→05 (yes) · e08:05→22 (no) · e10:22→06 (no) · e11:06→07 (unlabeled) · e12:07→12 (no) · e19:12→13 (unlabeled) · e20:13→14 (unlabeled) · e21:14→04 (unlabeled) · e05:04→17 (no) · e22:17→18 (yes) · e24:18→EXIT (unlabeled)` |
| LU-06 | `00→01→02→03→04→05→22→06→07→08→09→10→12→13→14→04→17→18→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e06:04→05 (yes) · e08:05→22 (no) · e10:22→06 (no) · e11:06→07 (unlabeled) · e13:07→08 (yes) · e14:08→09 (unlabeled) · e15:09→10 (yes) · e17:10→12 (unlabeled) · e19:12→13 (unlabeled) · e20:13→14 (unlabeled) · e21:14→04 (unlabeled) · e05:04→17 (no) · e22:17→18 (yes) · e24:18→EXIT (unlabeled)` |
| LU-07 | `00→01→02→03→04→05→22→06→07→08→09→11→12→13→14→04→17→18→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e06:04→05 (yes) · e08:05→22 (no) · e10:22→06 (no) · e11:06→07 (unlabeled) · e13:07→08 (yes) · e14:08→09 (unlabeled) · e16:09→11 (no) · e18:11→12 (unlabeled) · e19:12→13 (unlabeled) · e20:13→14 (unlabeled) · e21:14→04 (unlabeled) · e05:04→17 (no) · e22:17→18 (yes) · e24:18→EXIT (unlabeled)` |
| LU-08 | `00→01→02→03→04→17→19→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e05:04→17 (no) · e23:17→19 (no) · e25:19→EXIT (unlabeled)` |

## `CardValidator.detectBrand`

Matrix: 16 candidate path rows × 40 CFG edge columns; exact rank 16 = V(G) 16.

| Path ID | CFG node sequence | CFG edge IDs / labels |
|---|---|---|
| DB-01 | `00→01→02→27→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e02:02→27 (yes) · e39:27→EXIT (unlabeled)` |
| DB-02 | `00→01→02→03→04→05→27→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e06:04→05 (yes) · e07:05→27 (no) · e39:27→EXIT (unlabeled)` |
| DB-03 | `00→01→02→03→04→08→09→10→11→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e05:04→08 (no) · e10:08→09 (unlabeled) · e11:09→10 (yes) · e13:10→11 (yes) · e36:11→EXIT (unlabeled)` |
| DB-04 | `00→01→02→03→04→05→06→04→05→27→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e06:04→05 (yes) · e08:05→06 (yes) · e09:06→04 (unlabeled) · e06:04→05 (yes) · e07:05→27 (no) · e39:27→EXIT (unlabeled)` |
| DB-05 | `00→01→02→03→04→08→09→14→24→27→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e05:04→08 (no) · e10:08→09 (unlabeled) · e12:09→14 (no) · e19:14→24 (no) · e30:24→27 (no) · e39:27→EXIT (unlabeled)` |
| DB-06 | `00→01→02→03→04→08→09→10→12→11→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e05:04→08 (no) · e10:08→09 (unlabeled) · e11:09→10 (yes) · e14:10→12 (no) · e15:12→11 (yes) · e36:11→EXIT (unlabeled)` |
| DB-07 | `00→01→02→03→04→08→09→10→12→13→11→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e05:04→08 (no) · e10:08→09 (unlabeled) · e11:09→10 (yes) · e14:10→12 (no) · e16:12→13 (no) · e17:13→11 (yes) · e36:11→EXIT (unlabeled)` |
| DB-08 | `00→01→02→03→04→08→09→10→12→13→14→24→27→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e05:04→08 (no) · e10:08→09 (unlabeled) · e11:09→10 (yes) · e14:10→12 (no) · e16:12→13 (no) · e18:13→14 (no) · e19:14→24 (no) · e30:24→27 (no) · e39:27→EXIT (unlabeled)` |
| DB-09 | `00→01→02→03→04→08→09→14→15→16→17→19→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e05:04→08 (no) · e10:08→09 (unlabeled) · e12:09→14 (no) · e20:14→15 (yes) · e21:15→16 (unlabeled) · e22:16→17 (yes) · e24:17→19 (yes) · e37:19→EXIT (unlabeled)` |
| DB-10 | `00→01→02→03→04→08→09→14→15→16→18→24→27→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e05:04→08 (no) · e10:08→09 (unlabeled) · e12:09→14 (no) · e20:14→15 (yes) · e21:15→16 (unlabeled) · e23:16→18 (no) · e26:18→24 (no) · e30:24→27 (no) · e39:27→EXIT (unlabeled)` |
| DB-11 | `00→01→02→03→04→08→09→14→15→16→17→18→24→27→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e05:04→08 (no) · e10:08→09 (unlabeled) · e12:09→14 (no) · e20:14→15 (yes) · e21:15→16 (unlabeled) · e22:16→17 (yes) · e25:17→18 (no) · e26:18→24 (no) · e30:24→27 (no) · e39:27→EXIT (unlabeled)` |
| DB-12 | `00→01→02→03→04→08→09→14→15→16→18→20→19→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e05:04→08 (no) · e10:08→09 (unlabeled) · e12:09→14 (no) · e20:14→15 (yes) · e21:15→16 (unlabeled) · e23:16→18 (no) · e27:18→20 (yes) · e28:20→19 (yes) · e37:19→EXIT (unlabeled)` |
| DB-13 | `00→01→02→03→04→08→09→14→15→16→18→20→24→27→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e05:04→08 (no) · e10:08→09 (unlabeled) · e12:09→14 (no) · e20:14→15 (yes) · e21:15→16 (unlabeled) · e23:16→18 (no) · e27:18→20 (yes) · e29:20→24 (no) · e30:24→27 (no) · e39:27→EXIT (unlabeled)` |
| DB-14 | `00→01→02→03→04→08→09→14→24→25→26→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e05:04→08 (no) · e10:08→09 (unlabeled) · e12:09→14 (no) · e19:14→24 (no) · e31:24→25 (yes) · e32:25→26 (yes) · e38:26→EXIT (unlabeled)` |
| DB-15 | `00→01→02→03→04→08→09→14→24→25→28→26→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e05:04→08 (no) · e10:08→09 (unlabeled) · e12:09→14 (no) · e19:14→24 (no) · e31:24→25 (yes) · e33:25→28 (no) · e34:28→26 (yes) · e38:26→EXIT (unlabeled)` |
| DB-16 | `00→01→02→03→04→08→09→14→24→25→28→27→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (unlabeled) · e03:02→03 (no) · e04:03→04 (unlabeled) · e05:04→08 (no) · e10:08→09 (unlabeled) · e12:09→14 (no) · e19:14→24 (no) · e31:24→25 (yes) · e33:25→28 (no) · e35:28→27 (no) · e39:27→EXIT (unlabeled)` |

## `RunLengthCodec.encode`

Matrix: 8 candidate path rows × 24 CFG edge columns; exact rank 8 = V(G) 8.

| Path ID | CFG node sequence | CFG edge IDs / labels |
|---|---|---|
| RE-01 | `00→01→02→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (yes) · e23:02→EXIT (unlabeled)` |
| RE-02 | `00→01→03→16→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e03:03→16 (yes) · e21:16→EXIT (unlabeled)` |
| RE-03 | `00→01→03→04→05→17→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e04:03→04 (no) · e05:04→05 (unlabeled) · e06:05→17 (no) · e22:17→EXIT (unlabeled)` |
| RE-04 | `00→01→03→04→05→06→02→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e04:03→04 (no) · e05:04→05 (unlabeled) · e07:05→06 (yes) · e08:06→02 (yes) · e23:02→EXIT (unlabeled)` |
| RE-05 | `00→01→03→04→05→06→07→08→12→20→13→05→17→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e04:03→04 (no) · e05:04→05 (unlabeled) · e07:05→06 (yes) · e09:06→07 (no) · e10:07→08 (unlabeled) · e11:08→12 (no) · e16:12→20 (unlabeled) · e18:20→13 (no) · e20:13→05 (unlabeled) · e06:05→17 (no) · e22:17→EXIT (unlabeled)` |
| RE-06 | `00→01→03→04→05→06→07→08→09→12→20→13→05→17→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e04:03→04 (no) · e05:04→05 (unlabeled) · e07:05→06 (yes) · e09:06→07 (no) · e10:07→08 (unlabeled) · e12:08→09 (yes) · e13:09→12 (no) · e16:12→20 (unlabeled) · e18:20→13 (no) · e20:13→05 (unlabeled) · e06:05→17 (no) · e22:17→EXIT (unlabeled)` |
| RE-07 | `00→01→03→04→05→06→07→08→09→10→08→12→20→13→05→17→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e04:03→04 (no) · e05:04→05 (unlabeled) · e07:05→06 (yes) · e09:06→07 (no) · e10:07→08 (unlabeled) · e12:08→09 (yes) · e14:09→10 (yes) · e15:10→08 (unlabeled) · e11:08→12 (no) · e16:12→20 (unlabeled) · e18:20→13 (no) · e20:13→05 (unlabeled) · e06:05→17 (no) · e22:17→EXIT (unlabeled)` |
| RE-08 | `00→01→03→04→05→06→07→08→12→20→21→13→05→17→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e04:03→04 (no) · e05:04→05 (unlabeled) · e07:05→06 (yes) · e09:06→07 (no) · e10:07→08 (unlabeled) · e11:08→12 (no) · e16:12→20 (unlabeled) · e17:20→21 (yes) · e19:21→13 (unlabeled) · e20:13→05 (unlabeled) · e06:05→17 (no) · e22:17→EXIT (unlabeled)` |

## `RunLengthCodec.decode`

Matrix: 12 candidate path rows × 33 CFG edge columns; exact rank 12 = V(G) 12.

| Path ID | CFG node sequence | CFG edge IDs / labels |
|---|---|---|
| RD-01 | `00→01→02→EXIT` | `e00:00→01 (unlabeled) · e01:01→02 (yes) · e32:02→EXIT (unlabeled)` |
| RD-02 | `00→01→03→22→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e03:03→22 (yes) · e30:22→EXIT (unlabeled)` |
| RD-03 | `00→01→03→05→06→23→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e04:03→05 (no) · e05:05→06 (unlabeled) · e06:06→23 (no) · e31:23→EXIT (unlabeled)` |
| RD-04 | `00→01→03→05→06→07→02→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e04:03→05 (no) · e05:05→06 (unlabeled) · e07:06→07 (yes) · e08:07→02 (yes) · e32:02→EXIT (unlabeled)` |
| RD-05 | `00→01→03→05→06→07→08→09→20→06→23→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e04:03→05 (no) · e05:05→06 (unlabeled) · e07:06→07 (yes) · e09:07→08 (no) · e10:08→09 (unlabeled) · e11:09→20 (no) · e29:20→06 (unlabeled) · e06:06→23 (no) · e31:23→EXIT (unlabeled)` |
| RD-06 | `00→01→03→05→06→07→08→09→10→20→06→23→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e04:03→05 (no) · e05:05→06 (unlabeled) · e07:06→07 (yes) · e09:07→08 (no) · e10:08→09 (unlabeled) · e12:09→10 (yes) · e13:10→20 (no) · e29:20→06 (unlabeled) · e06:06→23 (no) · e31:23→EXIT (unlabeled)` |
| RD-07 | `00→01→03→05→06→07→08→09→10→11→12→15→02→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e04:03→05 (no) · e05:05→06 (unlabeled) · e07:06→07 (yes) · e09:07→08 (no) · e10:08→09 (unlabeled) · e12:09→10 (yes) · e14:10→11 (yes) · e15:11→12 (unlabeled) · e16:12→15 (no) · e23:15→02 (yes) · e32:02→EXIT (unlabeled)` |
| RD-08 | `00→01→03→05→06→07→08→09→10→11→12→26→15→02→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e04:03→05 (no) · e05:05→06 (unlabeled) · e07:06→07 (yes) · e09:07→08 (no) · e10:08→09 (unlabeled) · e12:09→10 (yes) · e14:10→11 (yes) · e15:11→12 (unlabeled) · e17:12→26 (yes) · e18:26→15 (no) · e23:15→02 (yes) · e32:02→EXIT (unlabeled)` |
| RD-09 | `00→01→03→05→06→07→08→09→10→11→12→26→13→14→02→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e04:03→05 (no) · e05:05→06 (unlabeled) · e07:06→07 (yes) · e09:07→08 (no) · e10:08→09 (unlabeled) · e12:09→10 (yes) · e14:10→11 (yes) · e15:11→12 (unlabeled) · e17:12→26 (yes) · e19:26→13 (yes) · e20:13→14 (unlabeled) · e21:14→02 (yes) · e32:02→EXIT (unlabeled)` |
| RD-10 | `00→01→03→05→06→07→08→09→10→11→12→26→13→14→12→15→02→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e04:03→05 (no) · e05:05→06 (unlabeled) · e07:06→07 (yes) · e09:07→08 (no) · e10:08→09 (unlabeled) · e12:09→10 (yes) · e14:10→11 (yes) · e15:11→12 (unlabeled) · e17:12→26 (yes) · e19:26→13 (yes) · e20:13→14 (unlabeled) · e22:14→12 (no) · e16:12→15 (no) · e23:15→02 (yes) · e32:02→EXIT (unlabeled)` |
| RD-11 | `00→01→03→05→06→07→08→09→10→11→12→15→16→17→06→23→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e04:03→05 (no) · e05:05→06 (unlabeled) · e07:06→07 (yes) · e09:07→08 (no) · e10:08→09 (unlabeled) · e12:09→10 (yes) · e14:10→11 (yes) · e15:11→12 (unlabeled) · e16:12→15 (no) · e24:15→16 (no) · e25:16→17 (unlabeled) · e26:17→06 (no) · e06:06→23 (no) · e31:23→EXIT (unlabeled)` |
| RD-12 | `00→01→03→05→06→07→08→09→10→11→12→15→16→17→18→17→06→23→EXIT` | `e00:00→01 (unlabeled) · e02:01→03 (no) · e04:03→05 (no) · e05:05→06 (unlabeled) · e07:06→07 (yes) · e09:07→08 (no) · e10:08→09 (unlabeled) · e12:09→10 (yes) · e14:10→11 (yes) · e15:11→12 (unlabeled) · e16:12→15 (no) · e24:15→16 (no) · e25:16→17 (unlabeled) · e27:17→18 (yes) · e28:18→17 (unlabeled) · e26:17→06 (no) · e06:06→23 (no) · e31:23→EXIT (unlabeled)` |


## Feasible route and executed-vector rank audit

The five targeted methods were traced against exact checked-in JUnit inputs and actual source predicates. Each row below is a separate CFG edge-vector matrix; exact rational row reduction establishes the selected executed witness rank.

| Method | CFG edge columns | Structural V(G) | Executed path rows | Exact executed rank | Feasible basis rank represented |
|---|---:|---:|---:|---:|---:|
| `PricingEngine.price` | 86 | 28 | 27 | 27 | 27 |
| `CardValidator.isLuhnValid` | 26 | 8 | 12 | 8 | 8 |
| `CardValidator.detectBrand` | 40 | 16 | 23 | 16 | 16 |
| `RunLengthCodec.encode` | 24 | 8 | 9 | 7 | 7 |
| `RunLengthCodec.decode` | 33 | 12 | 16 | 12 | 12 |
| **Targeted methods** | **separate block-diagonal matrices** | **72** | **87** | **70** | **70** |
| Previously mapped 15 methods | — | 52 | — | 52 | 52 |
| **All 20 methods** | **separate method CFGs** | **124** | — | **122** | **122** |

The exact rank computations use rational row reduction over edge-traversal vectors. Structural CFG ranks are 28, 8, 16, 8, and 12. The executed source-level route matrices have ranks 27, 8, 16, 7, and 12. Their combined block-diagonal rank is 70; adding the 52 previously mapped independent vectors gives total rank 122. JaCoCo branch counters are not substituted for this calculation.

### Proven infeasible residual dimensions

The structural basis includes these two impossible vectors, each representative of one residual dimension:

- **PE-18, `PricingEngine.price`:** `00->01->02->03->05->06->07->18->25->26->27->34->61->35->43->44->45->46->48->49->52->59->EXIT`. Nodes 01–03 establish `items != null`, non-empty items, and non-null tier. Therefore the first `for (LineItem item : items)` check at node 07 cannot take the `no` edge until at least one node 08–24 item body has executed. PE-18 takes it immediately. PE-19…PE-24 share this impossible zero-iteration prefix and do not add another independent residual dimension.
- **RE-03, `RunLengthCodec.encode`:** `00->01->03->04->05->17->EXIT`. Node 03 returns immediately for empty input. To reach initialization node 04, input must be non-empty, so the first `i < n` decision at node 05 must be true. This path takes its false edge immediately. The other residual encode candidate shares this zero-iteration constraint.

The remaining graph basis dimensions are represented by executed source-level route vectors. Exact inputs, edge sequences, assertions, test method names, and PASS evidence are in `BASIS_PATH_TRACEABILITY_MATRIX.md`. Route reconstruction is source-level; no Java bytecode path instrumentation was added. Unbounded loop paths are not exhaustively enumerated.


## Feasible-basis completion status correction — 2026-12-17

Exact rational rank verifies independence of the selected structural CFG basis vectors and the recorded executed route vectors. The executed witnesses have combined rank 122/124. PE-18 and RE-03 are proven infeasible as selected graph routes. This alone does not prove the feasible path space has dimension 122, and no proof has been produced that excludes alternate feasible vectors replacing these two candidates. Accordingly, full feasible-basis coverage is PARTIAL / NOT VERIFIED. JaCoCo branch coverage remains a separate metric and does not resolve this path-space question.

## Bounded source-predicate exploration — 2026-12-17

To search for a feasible replacement vector without adding redundant JUnit cases, the checked-in source path tracer was explored over equivalence representatives. The deterministic script is `scripts/audit_whitebox_feasible_path_rank.py`; run it from the repository root with `python scripts/audit_whitebox_feasible_path_rank.py`. Output is preserved at `docs/testing/evidence/basis-path-final-20261217/feasible-path-rank-exploration.log`.

| Method | Exploration domain | Distinct edge vectors | Exact rank | Structural V(G) |
|---|---|---:|---:|---:|
| `PricingEngine.price` | 851,760 one-/two-item boundary cases plus 150,000 deterministic executions over 10,000 lists of 1–12 items; 219 cases place each malformed item type after zero, one, or two valid prefix items; existing invalid-input scenarios included | 70,086 | 27 | 28 |
| `RunLengthCodec.encode` | 9,842 strings including null (lengths 0–8 over digit/nondigit/equality representatives), plus 500 long-loop patterns covering runs and transitions through length 100 | 572 | 7 | 8 |

No new independent edge-vector dimension was found. The script is an analysis model based on source predicates, not JUnit execution or a proof over every possible Java string/number/list. The precondition explanation still proves that PE-18 and RE-03 themselves are infeasible, while finite exploration does not eliminate every possible alternate feasible basis. Therefore the formal status remains **122/124 selected structural vectors executed; complete feasible-basis coverage NOT VERIFIED**. No test was added merely to inflate test count.
