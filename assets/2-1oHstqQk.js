import{t as e}from"./jsx-runtime-BnxRlLMJ.js";import{n as t}from"./lib-BHnTV9cU.js";import"./Link-CEJsqf-b.js";import{n,t as r}from"./_components-CWVlTYYx.js";var i=e();function a(e){let a={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,span:`span`,ul:`ul`,...t(),...e.components};return(0,i.jsxs)(i.Fragment,{children:[(0,i.jsxs)(a.h1,{children:[`Advent of Code 2026 - Day 2`,(0,i.jsx)(a.span,{className:`subtitle`,children:`Fulminating Farmland`})]}),(0,i.jsx)(n,{frontMatter:e}),`
`,(0,i.jsx)(a.h2,{children:`Part 1`}),`
`,(0,i.jsx)(a.p,{children:`Realize that we don't need to actually simulate the endless list of waypoints. All we need is to figure out, given our current waypoint and the next instruction, how far we are moving.`}),`
`,`
`,(0,i.jsxs)(`table`,{children:[(0,i.jsx)(`thead`,{children:(0,i.jsxs)(`tr`,{children:[(0,i.jsx)(`td`,{}),(0,i.jsx)(`th`,{children:`r`}),(0,i.jsx)(`th`,{children:`o`}),(0,i.jsx)(`th`,{children:`y`}),(0,i.jsx)(`th`,{children:`g`}),(0,i.jsx)(`th`,{children:`b`}),(0,i.jsx)(`th`,{children:`v`})]})}),(0,i.jsxs)(`tbody`,{children:[(0,i.jsxs)(`tr`,{children:[(0,i.jsx)(`th`,{children:`r`}),(0,i.jsx)(`td`,{children:`6`}),(0,i.jsx)(`td`,{children:`5`}),(0,i.jsx)(`td`,{children:`4`}),(0,i.jsx)(`td`,{children:`3`}),(0,i.jsx)(`td`,{children:`2`}),(0,i.jsx)(`td`,{children:`1`})]}),(0,i.jsxs)(`tr`,{children:[(0,i.jsx)(`th`,{children:`o`}),(0,i.jsx)(`td`,{children:`1`}),(0,i.jsx)(`td`,{children:`6`}),(0,i.jsx)(`td`,{children:`5`}),(0,i.jsx)(`td`,{children:`4`}),(0,i.jsx)(`td`,{children:`3`}),(0,i.jsx)(`td`,{children:`2`})]}),(0,i.jsxs)(`tr`,{children:[(0,i.jsx)(`th`,{children:`y`}),(0,i.jsx)(`td`,{children:`2`}),(0,i.jsx)(`td`,{children:`1`}),(0,i.jsx)(`td`,{children:`6`}),(0,i.jsx)(`td`,{children:`5`}),(0,i.jsx)(`td`,{children:`4`}),(0,i.jsx)(`td`,{children:`3`})]}),(0,i.jsxs)(`tr`,{children:[(0,i.jsx)(`th`,{children:`g`}),(0,i.jsx)(`td`,{children:`3`}),(0,i.jsx)(`td`,{children:`2`}),(0,i.jsx)(`td`,{children:`1`}),(0,i.jsx)(`td`,{children:`6`}),(0,i.jsx)(`td`,{children:`5`}),(0,i.jsx)(`td`,{children:`4`})]}),(0,i.jsxs)(`tr`,{children:[(0,i.jsx)(`th`,{children:`b`}),(0,i.jsx)(`td`,{children:`4`}),(0,i.jsx)(`td`,{children:`3`}),(0,i.jsx)(`td`,{children:`2`}),(0,i.jsx)(`td`,{children:`1`}),(0,i.jsx)(`td`,{children:`6`}),(0,i.jsx)(`td`,{children:`5`})]}),(0,i.jsxs)(`tr`,{children:[(0,i.jsx)(`th`,{children:`v`}),(0,i.jsx)(`td`,{children:`5`}),(0,i.jsx)(`td`,{children:`4`}),(0,i.jsx)(`td`,{children:`3`}),(0,i.jsx)(`td`,{children:`2`}),(0,i.jsx)(`td`,{children:`1`}),(0,i.jsx)(`td`,{children:`6`})]})]})]}),`
`,(0,i.jsxs)(a.p,{children:[`If we ignore the diagonal entries, this is just modulo subtraction if we translate them as r=1, o=2, ..., v=6. In Fortran, `,(0,i.jsx)(a.code,{children:`modulo()`}),` gives you a positive number if the divisor is positive, and `,(0,i.jsx)(a.code,{children:`mod()`}),` (which is remainder) gives you a positive number if the dividend is positive. The former is what we want.`]}),`
`,(0,i.jsx)(a.pre,{children:(0,i.jsx)(a.code,{className:`language-fortran`,children:`distance = modulo(cur - last, 6)
`})}),`
`,(0,i.jsxs)(a.p,{children:[`But when `,(0,i.jsx)(a.code,{children:`cur == last`}),`, we want `,(0,i.jsx)(a.code,{children:`distance == 6`}),`, not 0. We fix this by mapping 0 to 6:`]}),`
`,(0,i.jsx)(a.pre,{children:(0,i.jsx)(a.code,{className:`language-fortran`,children:`distance = modulo(to - from - 1, 6) + 1
`})}),`
`,(0,i.jsxs)(a.p,{children:[`By the way, when I implemented both parts, I messed up and subtracted in the wrong direction. I suggest a separate function to make sure which is `,(0,i.jsx)(a.code,{children:`from`}),` and which is `,(0,i.jsx)(a.code,{children:`to`}),`:`]}),`
`,(0,i.jsx)(a.pre,{children:(0,i.jsx)(a.code,{className:`language-fortran`,children:`pure integer function distance(from, to)
  integer, intent(in) :: from, to
  distance = modulo(to - from - 1, 6) + 1
end function distance
`})}),`
`,`
`,(0,i.jsxs)(a.p,{children:[`With this, part 1 is trivial. We just loop through the program, each time mapping the instruction to a number using `,(0,i.jsx)(a.code,{children:`index("roygbv", prog(i:i))`}),`.`]}),`
`,(0,i.jsx)(a.h2,{children:`Part 2`}),`
`,(0,i.jsx)(a.p,{children:`When I go back to write the writeup, I noticed that this problem is actually easier than one might think at a glance:`}),`
`,(0,i.jsxs)(a.blockquote,{children:[`
`,(0,i.jsx)(a.p,{children:`it should always get the instruction that would cause it to move the furthest.`}),`
`]}),`
`,(0,i.jsx)(a.p,{children:`In other words, it directly asks you to make a greedy algorithm without asking you to prove that this leads to a globally optimal solution!`}),`
`,(0,i.jsx)(a.p,{children:`Furthermore, the example is already illustrative enough about the greedy process:`}),`
`,(0,i.jsxs)(a.ul,{children:[`
`,(0,i.jsx)(a.li,{children:`If there's an instruction that's the same as the current waypoint, use it, because nothing can beat a 6.`}),`
`,(0,i.jsxs)(a.li,{children:[`Otherwise, pick the one with the largest modulo distance.`,`
`,(0,i.jsxs)(a.ul,{children:[`
`,(0,i.jsxs)(a.li,{children:[`We start at 1 (`,(0,i.jsx)(a.code,{children:`r`}),`), in which case we should pick the largest number that exists, like 6 (`,(0,i.jsx)(a.code,{children:`v`}),`) or 5 (`,(0,i.jsx)(a.code,{children:`b`}),`).`]}),`
`,(0,i.jsxs)(a.li,{children:[`Then, each time, we have already eliminated all numbers larger than the current one in the instruction set, so we move down. For example, if we are at 5 (`,(0,i.jsx)(a.code,{children:`b`}),`), we need to look for 4 (`,(0,i.jsx)(a.code,{children:`g`}),`) or 3 (`,(0,i.jsx)(a.code,{children:`y`}),`).`]}),`
`]}),`
`]}),`
`]}),`
`,(0,i.jsxs)(a.p,{children:[`Therefore, instead of calculating the distance instruction-by-instruction, we can do it color-by-color. We count the number of instructions per color, and then execute them in the order of 1, 6, 5, 4, 3, 2. We can iterate this using a clever `,(0,i.jsx)(a.code,{children:`do`}),` loop:`]}),`
`,(0,i.jsx)(a.pre,{children:(0,i.jsx)(a.code,{className:`language-fortran`,children:`do i = 1, 6
  ! Iterate: 1, 6, 5, 4, 3, 2
  cur = modulo(1 - i, 6) + 1
  if (counts(cur) > 0) then
    ! Add distance
  end if
end do
`})}),`
`,(0,i.jsxs)(a.p,{children:[`For each color, we add the distance from the last color: `,(0,i.jsx)(a.code,{children:`distance(last, cur)`}),` (the first `,(0,i.jsx)(a.code,{children:`r`}),` also results in a jump from `,(0,i.jsx)(a.code,{children:`r`}),` to `,(0,i.jsx)(a.code,{children:`r`}),`, so we don't need to specially handle the boundary; just set `,(0,i.jsx)(a.code,{children:`last = 1`}),` initially), and then the remaining jumps, 6 units each time: `,(0,i.jsx)(a.code,{children:`(counts(cur) - 1) * 6`}),`.`]}),(0,i.jsx)(r,{frontMatter:e})]})}function o(e={}){let{wrapper:n}={...t(),...e.components};return n?(0,i.jsx)(n,{...e,children:(0,i.jsx)(a,{...e})}):a(e)}o.meta={tags:[`Mathematics`,`Greedy`],title:`Advent of Code 2026 - Day 2: Fulminating Farmland`,description:`Advent of Code 2026 - Day 2: Fulminating Farmland, a problem that involves Mathematics and Greedy. Solution written in Fortran, with detailed walkthrough and proof.`,year:2026,day:2};export{o as default};