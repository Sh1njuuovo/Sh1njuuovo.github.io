---
title: "矩阵（Matrix）"
date: 2026-09-14T23:57:44+08:00
section: note
series: algorithms
tags: ["LeetCode Hot 100"]
description: >-
  矩阵题的思路一般不难，难在把下标和边界写对。这一组的共性就是在二维下标上做文章，用坐标变换、访问标记或者方向排除来减少工作量。
---
## 一句话概括

矩阵题的思路一般不难，难在把下标和边界写对。这一组的共性就是在二维下标上做文章，用坐标变换、访问标记或者方向排除来减少工作量。

## 怎么选工具

- 要原地记住某些行和列的状态 → 借用第一行第一列当标记板
- 按固定顺序走格子 → 四条边界往里收缩
- 元素之间有固定的位置对应 → 坐标变换，或者四个位置一起轮换
- 行列各自有序 → 从右上角或左下角出发，每次排除一行或一列

## Python 基础：矩阵操作速查

### 行列和下标的写法

```python
m = len(matrix)        # 行数
n = len(matrix[0])     # 列数
matrix[r][c]           # r 是行，c 是列
matrix[r]              # 一整个行列表
```

### 创建矩阵的坑

```python
bad = [[0] * 3] * 2                  # 两行共享同一份数据，改一行两行都变
good = [[0] * n for _ in range(m)]   # 每行独立
```

### 方向数组和边界判断

```python
dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]   # 右 下 左 上
d = (d + 1) % 4                              # 顺时针转向

if 0 <= r < m and 0 <= c < n:                # 边界检查
```

Python 里下标 `-1` 表示最后一个元素，不会报错，所以漏写 `r >= 0` 这种检查只会读到错误数据，很难排查。

### 转置和翻转

```python
# 原地转置，内层从 i+1 开始，只处理对角线上方那一半
for i in range(m):
    for j in range(i + 1, n):
        matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]

# 便捷转置，返回新数据
transposed = [list(row) for row in zip(*matrix)]

# 水平翻转，每行左右颠倒
for row in matrix:
    row.reverse()

# 垂直翻转，行的顺序颠倒
matrix.reverse()
```

### 旋转的拼装

```python
(i, j) → 转置 → (j, i) → 每行左右翻转 → (j, n - 1 - i)
```

最后这个式子就是顺时针 90 度的映射。由此可以得到三条规律。

- 顺时针 90 度 = 转置 + 每行左右翻转
- 逆时针 90 度 = 转置 + 行的顺序颠倒
- 旋转 180 度 = 每行左右翻转 + 行的顺序颠倒

## Hot 100 四道题

### 73. 矩阵置零 —— 集合标记

**题干**

给定矩阵，如果某个元素为 `0`，就把它所在的整行和整列都置为 `0`。判断依据是修改前的零元素，要求原地修改；进阶要求常数额外空间。

**示例**

`[[1,1,1],[1,0,1],[1,1,1]]` 修改为 `[[1,0,1],[0,0,0],[1,0,1]]`。

```python
def setZeroes(matrix):
    m = len(matrix)
    n = len(matrix[0])

    row_zero = set()
    col_zero = set()

    for i in range(m):
        for j in range(n):
            if matrix[i][j] == 0:
                row_zero.add(i)
                col_zero.add(j)

    for i in range(m):
        for j in range(n):
            if i in row_zero or j in col_zero:
                matrix[i][j] = 0
```

- 第一遍扫描用 `row_zero` 和 `col_zero` 记录原矩阵中零元素所在的行和列
- 第二遍扫描时，行或列被记录过，就把当前位置置为 `0`
- 必须先完成记录，再统一置零，避免新写入的零影响判断
- 时间复杂度为 `O(m × n)`，额外空间为 `O(m + n)`，原矩阵直接修改，无需返回值

### 54. 螺旋矩阵 —— 方向数组 + 访问标记

**题干**

给定一个 `m × n` 矩阵，从左上角开始，按顺时针螺旋顺序返回全部元素。

**示例**

`[[1,2,3],[4,5,6],[7,8,9]]` 返回 `[1,2,3,6,9,8,7,4,5]`。

```python
def spiralOrder(matrix):
    dirs = [(0, 1), (1, 0), (0, -1), (-1, 0)]
    m = len(matrix)
    n = len(matrix[0])

    ans = []
    i = j = 0
    di = 0
    for _ in range(m * n):
        ans.append(matrix[i][j])
        matrix[i][j] = None
        x, y = i + dirs[di][0], j + dirs[di][1]
        if x < 0 or x >= m or y < 0 or y >= n or matrix[x][y] is None:
            di = (di + 1) % 4
        i += dirs[di][0]
        j += dirs[di][1]

    return ans
```

- `dirs` 按向右、向下、向左、向上的顺序保存四个方向，`di` 记录当前方向
- 每次读取当前位置后，将它改为 `None`，表示已经访问。这版会修改输入矩阵
- 先检查下一格是否越界或已访问，需要转弯时用 `(di + 1) % 4` 切换方向，再移动到下一格
- 总共读取 `m * n` 个元素。最后一次移动后循环结束，不会再读取那个位置
- 时间复杂度为 `O(m × n)`，除输出列表外的额外空间为 `O(1)`。题目输入是非空整数矩阵，因此可以用 `None` 作为访问标记

### 48. 旋转图像 —— 坐标变换

**题干**

给定 `n × n` 方阵，将它原地顺时针旋转 `90` 度。不能用另一个矩阵替代原矩阵。

**示例**

`[[1,2],[3,4]]` 修改为 `[[3,1],[4,2]]`。

```python
def rotate(matrix):
    n = len(matrix)

    # 转置
    for i in range(n):
        for j in range(i + 1, n):
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]

    # 每行左右翻转
    for i in range(n):
        matrix[i].reverse()
```

- 坐标映射是 `(i, j) → (j, n - 1 - i)`
- 把旋转拆成转置加翻转，两段各自都简单，不容易写错
- 一步到位的写法是找同一环上的四个位置一起轮换，用临时变量保证不丢数据

```python
n = len(matrix)
for i in range(n // 2):
    for j in range(i, n - 1 - i):
        temp = matrix[i][j]
        matrix[i][j] = matrix[n - 1 - j][i]
        matrix[n - 1 - j][i] = matrix[n - 1 - i][n - 1 - j]
        matrix[n - 1 - i][n - 1 - j] = matrix[j][n - 1 - i]
        matrix[j][n - 1 - i] = temp
```

- 易错：转置的内层要从 `i + 1` 开始，从 0 开始会换两次等于没换；`matrix[i] = matrix[i][::-1]` 不是原地修改，要用 `reverse()`

### 240. 搜索二维矩阵 II —— 从角出发排除

**题干**

给定矩阵和目标值 `target`，判断目标是否存在。矩阵每一行从左到右递增，每一列从上到下递增。

**示例**

`matrix = [[1,4],[2,5]]`，`target = 2`，返回 `True`。

```python
def searchMatrix(matrix, target):
    if not matrix or not matrix[0]:
        return False

    m, n = len(matrix), len(matrix[0])
    i, j = 0, n - 1          # 从右上角出发

    while i < m and j >= 0:
        if matrix[i][j] == target:
            return True
        elif matrix[i][j] > target:
            j -= 1           # 这一列都太大，排除整列
        else:
            i += 1           # 这一行都太小，排除整行

    return False
```

- 右上角是这一行最大的数，也是这一列最小的数，所以比较之后方向唯一
- 比 target 大就排除整列，往左走；比 target 小就排除整行，往下走
- 左上角和右下角不能用，因为比较结果指向两个方向，无法决定走哪边
- 易错：循环条件两个都要写，`i` 只增不减，`j` 只减不增；这题不是全局有序，不能直接整体二分

## 四题对比

| 题号 | 问什么 | 套路 | 时间 | 额外空间 |
| --- | --- | --- | --- | --- |
| 73 | 把 0 所在的行列清空 | 集合标记 | O(m × n) | O(m + n) |
| 54 | 按螺旋顺序读元素 | 方向数组 + 访问标记 | O(m × n) | O(1) |
| 48 | 原地顺时针旋转 90 度 | 坐标变换 | O(n²) | O(1) |
| 240 | 在行列有序的矩阵里查找 | 从角出发排除 | O(m + n) | O(1) |

## 容易混的两个点

**74 和 240 不是一类。** 74 的条件是每行有序，并且下一行的第一个数大于上一行的最后一个数，把矩阵按行接起来就是整体升序，做一次二分就够。240 只有行内和列内有序，接起来不是有序数组，只能用从角出发的走法。

**方向和下标混用。** 几行遍历用 `i`，几列遍历用 `j`，从第一题就固定这个习惯。矩阵题写错的下标用肉眼看很难发现，靠习惯能省很多排查时间。

## 共同规律

四题都围绕「二维下标」做文章，只是角度不同。

- 73 用集合记录零元素所在的行列，再统一置零
- 54 用方向数组控制移动，用 `None` 标记走过的位置
- 48 把旋转拆成转置和翻转两个简单操作，避免直接搬元素时互相覆盖
- 240 找到右上角这个分界位置，让每一步都能确定唯一的搜索方向

写矩阵题时，先花一分钟把行列下标的含义和边界写清楚，再动手写循环。这一步做扎实，后面基本不会出错。
