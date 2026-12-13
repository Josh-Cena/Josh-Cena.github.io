import{t as e}from"./jsx-runtime-BnxRlLMJ.js";import{n as t}from"./lib-BHnTV9cU.js";import"./Link-CEJsqf-b.js";import{n,t as r}from"./_components-BcJSr16s.js";var i=e();function a(e){let a={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(a.h1,{children:[`Advent of Code 2026 - Day 5`,(0,i.jsx)(a.span,{className:`subtitle`,children:`Rhythmic Factory`})]}),(0,i.jsx)(n,{frontMatter:e}),`
`,`
`,(0,i.jsx)(a.h2,{children:`Part 1`}),`
`,(0,i.jsx)(a.p,{children:`A lot of the complexity in this problem again comes from using Fortran. Takes me some 25 lines just to parse the input, while the representation of the buttons are also quite ugly:`}),`
`,(0,i.jsx)(a.pre,{children:(0,i.jsx)(a.code,{className:`language-fortran`,children:`integer, parameter :: num = 1, mult = 2, div = 3, rep = 4, oct = 5, bksp = 6

type :: button
  integer :: kind
  integer :: arg = 0
  character :: digit1 = "0", digit2 = "0"
end type button
`})}),`
`,(0,i.jsxs)(a.p,{children:[`It's basically a tagged union but you have to use generic names like `,(0,i.jsx)(a.code,{children:`arg1`}),`. In Rust this would be elegant:`]}),`
`,(0,i.jsx)(a.pre,{children:(0,i.jsx)(a.code,{className:`language-rust`,children:`enum Button {
  App(Int),
  Mult(Int),
  Div(Int),
  Rep(String, String),
  Oct,
  Bksp,
}
`})}),`
`,(0,i.jsx)(a.p,{children:`Worth noting that there are two competing representations of the number on screen: as a number and as a string.`}),`
`,(0,i.jsxs)(a.ul,{children:[`
`,(0,i.jsxs)(a.li,{children:[(0,i.jsx)(a.code,{children:`app`}),`, `,(0,i.jsx)(a.code,{children:`mult`}),`, `,(0,i.jsx)(a.code,{children:`div`}),`, `,(0,i.jsx)(a.code,{children:`bksp`}),`: use number representation, `,(0,i.jsx)(a.code,{children:`num = num * 10 + arg`}),`, `,(0,i.jsx)(a.code,{children:`num = num * arg`}),`, `,(0,i.jsx)(a.code,{children:`num = num / arg`}),`, `,(0,i.jsx)(a.code,{children:`num = num / 10`})]}),`
`,(0,i.jsxs)(a.li,{children:[(0,i.jsx)(a.code,{children:`rep`}),`: use string representation, `,(0,i.jsx)(a.code,{children:`str = replace(str, digit1, digit2)`})]}),`
`,(0,i.jsxs)(a.li,{children:[(0,i.jsx)(a.code,{children:`oct`}),`: use both representations, `,(0,i.jsx)(a.code,{children:`write(str, "(O0)") num`})]}),`
`]}),`
`,(0,i.jsxs)(a.p,{children:[`If we choose one canonical representation, then certain operations would require a back-and-forth conversion, like `,(0,i.jsx)(a.code,{children:`num = int_to_string(num * arg)`}),`, so instead of doing this, we use the two representations simultaneously.`]}),`
`,(0,i.jsx)(a.pre,{children:(0,i.jsx)(a.code,{className:`language-fortran`,children:`type :: screen
  integer :: num
  character(:), allocatable :: str
end type screen
`})}),`
`,(0,i.jsxs)(a.p,{children:[`Now each operation only does one conversion: either copy `,(0,i.jsx)(a.code,{children:`num`}),` into `,(0,i.jsx)(a.code,{children:`str`}),` or copy `,(0,i.jsx)(a.code,{children:`str`}),` into `,(0,i.jsx)(a.code,{children:`num`}),`.`]}),`
`,(0,i.jsx)(a.pre,{children:(0,i.jsx)(a.code,{className:`language-fortran`,children:`select case (b%kind)
case (app)
  next%num = cur%num * 10 + b%arg
  next%str = int_to_string(next%num)
case (mult)
  next%num = cur%num * b%arg
  next%str = int_to_string(next%num)
case (div)
  next%num = cur%num / b%arg
  next%str = int_to_string(next%num)
case (rep)
  next%str = cur%str
  do i = 1, len(next%str)
    if (next%str(i:i) == b%digit1) next%str(i:i) = b%digit2
  end do
  next%num = string_to_int(next%str)
case (oct)
  write(buf, "(O0)") cur%num
  next%str = trim(buf)
  next%num = string_to_int(next%str)
case (bksp)
  next%num = cur%num / 10
  next%str = int_to_string(next%num)
end select
`})}),`
`,(0,i.jsxs)(a.p,{children:[`Once we know how to execute one button, in part 1, we just enumerate all 3-button sequences and record their outcomes. Note that with three key presses you cannot get over 1000, because after the first press you have a 1-digit number and each subsequent press gives you at most one more digit (assuming multiplication, appending, and replacement are all single digit). Therefore we can use a `,(0,i.jsx)(a.code,{children:`logical :: seen(0:999)`}),` to keep track of which numbers have been attained.`]}),`
`,(0,i.jsx)(a.pre,{children:(0,i.jsx)(a.code,{className:`language-fortran`,children:`do i = 1, size(buttons)
  s1 = exec_button(buttons(i), screen(0, "0"))
  seen(s1%num) = .true.
  do j = 1, size(buttons)
    s2 = exec_button(buttons(j), s1)
    seen(s2%num) = .true.
    do k = 1, size(buttons)
      s3 = exec_button(buttons(k), s2)
      seen(s3%num) = .true.
    end do
  end do
end do
`})}),`
`,(0,i.jsxs)(a.p,{children:[`Finally just output the sum of all indices for which `,(0,i.jsx)(a.code,{children:`seen(i)`}),` is true: `,(0,i.jsx)(a.code,{children:`sum([(i, i = 0, 999)], mask=seen)`}),`.`]}),`
`,(0,i.jsx)(a.h2,{children:`Part 2`}),`
`,(0,i.jsxs)(a.p,{children:[`Now we can do state transitions indefinitely, with the boundary condition that you can't exceed `,(0,i.jsx)(a.code,{children:`9999`}),`. To explore all states, we can run a graph traversal. Essentially, each number on screen is a state, and each button press is an outgoing edge. We don't need to revisit any state because we have already recorded all numbers it can turn into. I'm using a BFS here. We'll implement it many times this year. I eventually made a shared `,(0,i.jsx)(a.code,{children:`int_queue`}),` implementation (which stores vectors of integers):`]}),`
`,(0,i.jsx)(a.pre,{children:(0,i.jsx)(a.code,{className:`language-fortran`,children:`type, public :: int_queue
  private
  integer, allocatable :: items(:, :)
  integer :: head, tail
contains
  procedure :: init => init_queue
  procedure :: empty => queue_empty
  procedure :: push => enqueue
  procedure :: pop => dequeue
end type int_queue
`})}),`
`,(0,i.jsxs)(a.p,{children:[`Now the remaining is standard BFS. Start at the state 0, and each time enumerate all button presses, removing branches for which `,(0,i.jsx)(a.code,{children:`ns%num > 9999`}),`.`]}),`
`,(0,i.jsx)(a.pre,{children:(0,i.jsx)(a.code,{className:`language-fortran`,children:`call q%init(size(seen), width=1)
call q%push([0])

do while (.not. q%empty())
  call q%pop(cur)
  s = screen(cur(1), int_to_string(cur(1)))
  do i = 1, size(buttons)
    ns = exec_button(buttons(i), s)
    if (ns%num > 9999) cycle
    if (seen(ns%num)) cycle
    seen(ns%num) = .true.
    call q%push([ns%num])
  end do
end do
`})}),(0,i.jsx)(r,{frontMatter:e})]})}function o(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,i.jsx)(n,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}o.meta={tags:[`BFS/DFS`],title:`Advent of Code 2026 - Day 5: Rhythmic Factory`,description:`Advent of Code 2026 - Day 5: Rhythmic Factory, a problem that involves BFS/DFS. Solution written in Fortran, with detailed walkthrough and proof.`,year:2026,day:5};export{o as default};