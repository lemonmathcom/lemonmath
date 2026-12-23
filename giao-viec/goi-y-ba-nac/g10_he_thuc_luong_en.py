# -*- coding: utf-8 -*-
"""Bản tiếng Anh của gợi ý ba nấc: Toán 10, chương Hệ thức lượng trong tam giác (Trigonometry in triangles).
E[số thứ tự] = ([3 gợi ý], {phương án sai: lời giải thích}); số thứ tự trùng g10_he_thuc_luong.py.
FAM[lời tiếng Việt của câu tự sinh] = lời tiếng Anh; {0}, {1}… là các công thức thay đổi theo từng câu. Dựng: dung_en.py."""
half = r'The factor $\dfrac12$ at the front of the area formula is missing.'
E = {}

E[1] = ([r'The angle $150^\circ$ is obtuse. What sign does the cosine of an obtuse angle have?', r'Which special angle is supplementary to $150^\circ$?', r'Use $\cos(180^\circ-x)=-\cos x$ with the supplementary angle you have just found.'], {
 'A': r'The size is right. The sign still has to change, because the cosine of an obtuse angle is always negative.',
 'C': r'This is $\sin150^\circ$. When you move to the supplementary angle, sine stays the same and cosine changes sign.',
 'D': r'The sign is right, but this is $\cos120^\circ$. The supplementary angle of $150^\circ$ is $30^\circ$, not $60^\circ$.'})
E[2] = ([r'Tangent is the ratio $\dfrac{\sin x}{\cos x}$. Cotangent is the ratio $\dfrac{\cos x}{\sin x}$.', r'A ratio is undefined when its denominator is $0$. What is the denominator in each option?', r'From $0^\circ$ to $180^\circ$, at which angle is cosine equal to $0$, and at which angles is sine equal to $0$?'], {
 'A': r'$\tan0^\circ=\dfrac01=0$ is defined. A numerator of $0$ is fine; only the denominator must be different from $0$.',
 'B': r'$\cot90^\circ=\dfrac01=0$ is defined. Cotangent is undefined only when $\sin x=0$.',
 'D': r'$\cos180^\circ=-1$. Sine and cosine are defined for every angle.'})
E[3] = ([r'The angle $\alpha$ lies between $90^\circ$ and $180^\circ$. What sign does $\cos\alpha$ have there?', r'Which identity links $\sin\alpha$ and $\cos\alpha$?', r'Substitute $\sin\alpha$ into $\sin^2\alpha+\cos^2\alpha=1$ to find $\cos^2\alpha$, then choose the sign.'], {
 'A': r'You have the right size. Since $\alpha$ is obtuse, $\cos\alpha$ must be negative.',
 'C': r'This is $1-\sin\alpha$. The identity you need has squares: $\cos^2\alpha=1-\sin^2\alpha$.',
 'D': r'The sign is right. The size is missing the squares: take $1-\sin^2\alpha$, then the square root.'})
E[4] = ([r'Rewrite $120^\circ$ using its supplementary angle.', r'$\sin120^\circ=\sin60^\circ$, but $\cos120^\circ=-\cos60^\circ$.', r'Substitute the value of each factor, then work out the two products before adding.'], {
 'B': r'You get this result if you take $\cos120^\circ=\dfrac12$. The cosine of an obtuse angle is negative.',
 'C': r'Perhaps $\sin30^\circ$ and $\cos30^\circ$ were swapped. Remember that $\sin30^\circ=\dfrac12$ and $\cos30^\circ=\dfrac{\sqrt3}{2}$.',
 'D': r'Perhaps the sign of $\sin120^\circ$ was changed instead of the sign of $\cos120^\circ$. An obtuse angle has positive sine and negative cosine.'})
E[5] = ([r'Check the steps one by one with the table of special angles.', r'The supplementary angle of $120^\circ$ is $60^\circ$. Supplementary angles have equal sines and opposite cosines.', r'Compare the signs of $\cos\alpha$ and $\tan\alpha$ in the solution. Do both of them fit an obtuse angle?'], {
 'B': r'$\sin120^\circ=\sin60^\circ=\dfrac{\sqrt3}{2}$, so this step is correct. Look again at the step before it.',
 'C': r'$180^\circ-120^\circ=60^\circ$ is correct. The slip is in an earlier step.',
 'D': r'$\tan120^\circ=-\sqrt3$ is correct. This negative sign shows that $\cos120^\circ$ cannot be positive.'})
E[6] = ([r'What is the sum of the three angles of a triangle? Use it to write $A+B$ in terms of $C$.', r'$A+B$ and $C$ are supplementary angles.', r'Supplementary angles have equal sines. What about their cosines? Then look at their tangents and cotangents.'], {
 'B': r'Supplementary angles have opposite cosines, so $\cos(A+B)=-\cos C$.',
 'C': r'Supplementary angles have equal sines. The sum here is $2\sin C$, which is always positive because $C$ is an angle of a triangle.',
 'D': r'The cotangents of supplementary angles are opposite too, so a minus sign is needed: $\cot(A+B)=-\cot C$.'})
E[7] = (E[3][0], {
 'A': r'You have the right size, but the sign still needs checking. The cosine of an obtuse angle must be negative.',
 'B': r'This is $1-\sin\alpha$, without the squares. A positive sign does not fit an obtuse angle either.',
 'D': r'The sign is right. For the size, take $1-\sin^2\alpha$ and then the square root, not $1-\sin\alpha$.'})
E[8] = ([r'Look for pairs of supplementary angles in the sum.', r'$\cos(180^\circ-x)=-\cos x$, so what do the two cosines in each pair add up to?', r'Pair $0^\circ$ with $180^\circ$, $20^\circ$ with $160^\circ$, and so on to the end. Is any angle left over?'], {
 'A': r'You get this result if the first term, $\cos0^\circ=1$, is left out.',
 'B': r'You get this result if the last term, $\cos180^\circ=-1$, is left out.',
 'C': r'Perhaps $\cos180^\circ=1$ was used. In fact $\cos180^\circ=-1$, which exactly cancels $\cos0^\circ$.'})
E[9] = ([r'$\cos\alpha$ is positive. Is $\alpha$ acute or obtuse?', r'Recall the cosines of the three special angles $30^\circ$, $45^\circ$ and $60^\circ$.', r'From $0^\circ$ to $180^\circ$ cosine decreases. The larger the angle, the smaller its cosine.'], {
 'A': r'$\cos45^\circ=\dfrac{\sqrt2}{2}$, which is greater than $\dfrac12$. A smaller cosine needs a larger angle.',
 'B': r'$\cos30^\circ=\dfrac{\sqrt3}{2}$. Perhaps you were thinking of $\sin30^\circ=\dfrac12$.',
 'C': r'$\cos90^\circ=0$, not $\dfrac12$. A positive cosine means an acute angle.'})
E[10] = ([r'The supplementary angle of $150^\circ$ is $30^\circ$.', r'Supplementary angles have equal sines. Their cosines and tangents are opposite.', r'Write down the trigonometric values of $30^\circ$, then compare them with each option.'], {
 'B': r'This chapter only uses angles from $0^\circ$ to $180^\circ$. When you study general angles, you will see that $\sin(-150^\circ)=-\dfrac12$.',
 'C': r'An obtuse angle has a negative tangent. The correct value is $\tan150^\circ=-\dfrac{\sqrt3}{3}$.',
 'D': r'$-\dfrac12$ is $\cos120^\circ$. For this angle, $\cos150^\circ=-\dfrac{\sqrt3}{2}$.'})
E[11] = ([r'The question asks for the false equality, so the other three are all true.', r'Check the signs first: $120^\circ$ and $135^\circ$ are both obtuse.', r'An obtuse angle has positive sine and negative cosine. In which option does the sign not fit?'], {
 'A': r'This equality is true, because $\cos120^\circ=-\cos60^\circ=-\dfrac12$. The question asks for the false one.',
 'C': r'This equality is true, because $\sin120^\circ=\sin60^\circ$. The question asks for the false one.',
 'D': r'This equality is true, because $\sin135^\circ=\sin45^\circ$. The question asks for the false one.'})

E[118] = ([r'You know two sides and the included angle. Which rule gives the third side?', r'Write $a^2=b^2+c^2-2bc\cos A$ and substitute the numbers.', r'$\cos120^\circ$ is negative, so the last term becomes an addition.'], {
 'B': r'You get this result if you take $\cos120^\circ=\dfrac12$. In fact $\cos120^\circ=-\dfrac12$.',
 'C': r'This is $\sqrt{b^2+c^2}$. That formula only works when $A=90^\circ$.',
 'D': r'The factor $2$ in the term $2bc\cos A$ is missing.'})
E[119] = ([r'You know one side and the opposite angle. Which rule links them to the circumradius $R$?', r'Write $\dfrac{a}{\sin A}=2R$.', r'Work out $\dfrac{a}{\sin A}$ first. The result is the diameter, not yet the radius.'], {
 'A': r'This is the diameter $2R$. You still have to halve it.',
 'B': r'Here the side was multiplied by $\sin A$. In the sine rule, the side is divided by the sine of the opposite angle.',
 'D': r'Here the side was multiplied by $\sin A$ and then halved. The first step should be to divide by $\sin A$.'})
E[120] = ([r'You know two sides and the included angle. Which area formula uses exactly these three facts?', r'Write $S=\dfrac12ab\sin C$.', r'Supplementary angles have equal sines, so $\sin150^\circ=\sin30^\circ$.'], {
 'A': half,
 'C': r'The size of $\cos150^\circ$ was used here. The area formula needs $\sin150^\circ$.',
 'D': r'Two things need fixing: include the factor $\dfrac12$, and use $\sin150^\circ$ instead of the cosine.'})
E[121] = ([r"With three sides you can use Heron's formula. This triangle is also isosceles, so drawing an altitude is just as quick.", r'Draw the altitude to the side of length $6$. Its foot cuts that side into two equal parts.', r"Find the altitude with Pythagoras' theorem, using $5$ as the hypotenuse. Then work out the area."], {
 'B': r'This is $\dfrac12\cdot5\cdot6$. It only works when the sides $5$ and $6$ are perpendicular.',
 'C': r'This is base times height. It still has to be halved.',
 'D': r'This is just the product of two sides, $5\cdot6$. The area needs the height that goes with the base.'})
E[122] = ([r'Angle $C$ is a right angle. What does the term $2ab\cos C$ equal then?', r'Write the cosine rule $c^2=a^2+b^2-2ab\cos C$ again and substitute the numbers yourself.', r"When $C$ is a right angle, the cosine rule becomes Pythagoras' theorem. Which step does not fit?"], {
 'A': r'$\cos90^\circ=0$ is correct. See how this value is used in the next step.',
 'C': r'$\sin90^\circ=1$ is correct, so there is nothing wrong with this step.',
 'D': r'The area of a right-angled triangle is half the product of its two shorter sides, so this step is correct.'})
E[123] = ([r'The given angle is at the vertex $C$, between the two known sides.', r'Use $AB^2=BC^2+AC^2-2\cdot BC\cdot AC\cdot\cos C$.', r'After substituting, take the square factor out of the square root.'], {
 'B': r'$(7\sqrt2)^2=98$, but $8^2+10^2-80$ is only $84$. Try working out the last term again.',
 'C': r'$(2\sqrt{11})^2=44$, which is far too small. The product $2\cdot8\cdot10\cdot\cos60^\circ$ equals $80$.',
 'D': r'$\sqrt{84}$ simplifies to $2\sqrt{21}$ because $84=4\cdot21$. A factor of $3$ would give $\sqrt{189}$.'})
E[124] = ([r'Draw the rhombus and its diagonals. What is special about triangle $ABC$ when $\widehat{ABC}=60^\circ$?', r'The diagonals are perpendicular and bisect each other, so $OB$ is an altitude of triangle $ABC$.', r'The altitude of an equilateral triangle with side $x$ is $\dfrac{x\sqrt3}{2}$. Here the side is $2a$.'], {
 'A': r'$OA$ and $OB$ lie on two perpendicular diagonals. Two vectors with different directions cannot be equal.',
 'B': r'$a$ is the length of $OA$, half of the shorter diagonal. The segment $OB$ belongs to the longer diagonal.',
 'D': r'This is the altitude of an equilateral triangle with side $a$. The side of the rhombus here is $2a$.'})
E[125] = ([r'The question asks for the false statement. Name the formula in each option, one by one.', r'Recall the right-hand side of the sine rule. Is it the radius or the diameter?', r'Test with a right angle at $A$: the hypotenuse $a$ is then the diameter, and $\sin A=1$.'], {
 'B': r"This is Heron's formula, which is true for every triangle.",
 'C': r'This is the cosine rule for the side $a$, so it is true.',
 'D': r'This is the area formula with two sides and the included angle, so it is true.'})
E[126] = ([r'Knowing $B+C$, you can find angle $A$ straight away.', r'The side $BC=a$ is opposite angle $A$. Use $\dfrac{a}{\sin A}=2R$.', r'Substitute the value of $\sin45^\circ$ to get $2R$, then halve it and rationalise the denominator.'], {
 'A': r'The value $\dfrac{\sqrt3}{2}$ goes with the angle $60^\circ$. Here $A=180^\circ-135^\circ=45^\circ$.',
 'B': r'This is the diameter $2R$. You still have to halve it.',
 'C': r'With $A=45^\circ$, the result cannot contain $\sqrt3$. Check angle $A$ again.'})
E[127] = ([r'Look for the angle opposite the side $a$.', r"Test with $A=90^\circ$: the formula must turn into Pythagoras' theorem.", r'When $A$ is acute, $a^2$ is less than $b^2+c^2$. So what sign must the term with $\cos A$ have?'], {
 'B': r"With $A=90^\circ$ this formula gives $a^2=b^2-c^2$, which contradicts Pythagoras' theorem. Both $b^2$ and $c^2$ have a plus sign.",
 'C': r'There must be a minus sign before $2bc\cos A$. With a plus sign, a smaller angle $A$ would give a longer side $a$.',
 'D': r'This formula is missing the factor $2$ in $2bc\cos A$.'})
E[128] = ([r'Angle $A$ lies between the two known sides $AB$ and $AC$.', r'Use $S=\dfrac12\cdot AB\cdot AC\cdot\sin A$.', r'Substitute $\sin30^\circ=\dfrac12$. Notice that the formula then has a factor of one half twice.'], {
 'A': half,
 'B': r'Two things need fixing: include the factor $\dfrac12$, and use $\sin30^\circ$ instead of $\cos30^\circ$.',
 'C': r'$\cos30^\circ$ was used here. The area formula needs $\sin30^\circ$.'})
E[129] = ([r'Write down the opposite pairs: $AB$ goes with angle $C$, and $AC$ goes with angle $B$.', r'Use the sine rule: $\dfrac{AC}{\sin B}=\dfrac{AB}{\sin C}$.', r'Substitute $\sin60^\circ=\dfrac{\sqrt3}{2}$ and $\sin45^\circ=\dfrac{\sqrt2}{2}$, then rationalise the denominator.'], {
 'B': r'This is $\dfrac{AB}{\sin C}$, the diameter $2R$. You still have to multiply by $\sin60^\circ$.',
 'C': r'You get this result if you take $\sin45^\circ=\dfrac12$. In fact $\sin45^\circ=\dfrac{\sqrt2}{2}$.',
 'D': r'The ratio $AC:AB$ equals $\sin60^\circ:\sin45^\circ$, about $1.22$. A length of $10$ is twice $AB$.'})
E[130] = ([r'Angle $C$ lies between the two known sides $BC$ and $AC$.', r'Use $AB^2=BC^2+AC^2-2\cdot BC\cdot AC\cdot\cos C$.', r'Substitute to get $AB^2$, then remember to take the square root.'], {
 'A': r'This is $AB^2$. You still have to take the square root.',
 'C': r'The third side is always shorter than the other two together, here less than $4+5=9$. So $11$ is impossible.',
 'D': r'$121$ is more than $4+5=9$, so it cannot be a side of this triangle. Check your substitution.'})
E[131] = ([r'Which formula links a side, its opposite angle and the radius $R$?', r'Write $\dfrac{a}{\sin A}=2R$ and make $a$ the subject.', r'Test with a right angle at $A$: then $a$ is the diameter of the circumcircle.'], {
 'A': r'When $A=90^\circ$, $\tan A$ is undefined while $a$ still equals $2R$. The sine rule uses $\sin A$.',
 'C': r'This formula is missing the factor $2$. The sine rule gives $\dfrac{a}{\sin A}=2R$, not $R$.',
 'D': r'When $A=90^\circ$ this formula gives $a=0$. The sine rule uses $\sin A$, not $\cos A$.'})
E[132] = ([r'$\tan A$ is negative, so $A$ is obtuse. What sign does $\cos A$ have?', r'Use $1+\tan^2A=\dfrac{1}{\cos^2A}$ to find $\cos A$.', r'Once you have $\cos A$, apply the cosine rule to the side $BC$.'], {
 'A': r'Angle $A$ is obtuse, so $BC^2$ must be greater than $3^2+4^2=25$. Here $(3\sqrt2)^2=18$ is smaller.',
 'B': r'$(4\sqrt3)^2=48$ is too large. With $\cos A=-\dfrac13$, the last term only adds $2\cdot3\cdot4\cdot\dfrac13=8$.',
 'D': r'$7=3+4$ only happens when the three points are on one line. In a triangle, $BC$ must be less than $7$.'})
E[133] = ([r'Angle $A$ lies between the two known sides $AB$ and $AC$.', r'Use $BC^2=AB^2+AC^2-2\cdot AB\cdot AC\cdot\cos A$.', r'Substitute to get $BC^2$, then take the square root.'], {
 'A': r'If $BC=AB=7$ and $A=60^\circ$, the triangle would have to be equilateral. But $AC$ equals $8$.',
 'B': r'$47$ is more than $7+8=15$, so it cannot be the third side of the triangle.',
 'D': r'There is an extra factor of $2$. From $BC^2=57$ you only need to take the square root.'})
E[134] = ([r'Which two sides meet at angle $B$? Which side is opposite it?', r'Use $\cos B=\dfrac{BA^2+BC^2-AC^2}{2\cdot BA\cdot BC}$.', r'Compare $AC^2$ with $BA^2+BC^2$ first. This tells you the sign of $\cos B$.'], {
 'A': r'The size is right but the sign is not. Since $9^2$ is greater than $4^2+7^2$, angle $B$ is obtuse.',
 'C': r'$\dfrac23$ is the value of $\cos A$, so perhaps the wrong angle was used. The side opposite angle $B$ is $AC=9$.',
 'D': r'Since $9^2$ is greater than $4^2+7^2$, angle $B$ is obtuse. So $\cos B$ must be negative.'})
E[135] = ([r'Which side is opposite the largest angle?', r'Write the cosine of that angle in terms of the three sides, using the cosine rule.', r'Add the squares of the two adjacent sides and subtract the square of the opposite side. Then divide by twice the product of the adjacent sides.'], {
 'B': r'The sign is not right. Since $5^2+8^2=89$ is greater than $9^2=81$, even the largest angle is acute.',
 'C': r'Work out each part again: the denominator is $2\cdot5\cdot8=80$, and the numerator is only $89-81=8$.',
 'D': r'A negative cosine means an obtuse angle. Here $5^2+8^2$ is greater than $9^2$, so the triangle has no obtuse angle.'})
E[136] = ([r'All four options are about the sine rule. Write the rule down first.', r'From $\dfrac{a}{\sin A}=\dfrac{b}{\sin B}=\dfrac{c}{\sin C}=2R$, rearrange to match the form of each option.', r'Look at the operation between a side and the sine of its opposite angle: is it division or multiplication?'], {
 'A': r'This is the sine rule itself, so it is correct. The question asks for the incorrect formula.',
 'B': r'From $\dfrac{a}{\sin A}=2R$ we get $\sin A=\dfrac{a}{2R}$, so this formula is correct.',
 'D': r'From $\dfrac{a}{\sin A}=\dfrac{c}{\sin C}$ we get $\sin C=\dfrac{c\sin A}{a}$, so this formula is correct.'})
E[137] = ([r'The question asks for the false statement. Name each formula first.', r'For the formulas with $R$, test a triangle with a right angle at $A$. The hypotenuse $a$ then equals $2R$.', r'Substitute $a=2R$ and $\sin A=1$ into each formula with $R$, and see whether the two sides are equal.'], {
 'A': r'This formula is true. Substitute $\sin C=\dfrac{c}{2R}$ into $S=\dfrac12ab\sin C$ to get it.',
 'C': r'This is the area formula with two sides and the included angle, so it is true.',
 'D': r'Rearranging the cosine rule $c^2=a^2+b^2-2ab\cos C$ gives this formula, so it is true.'})
E[138] = ([r'The condition links the three sides. Which rule turns a side into the sine of its opposite angle?', r'Write $a=2R\sin A$, and do the same for $b$ and $c$.', r'Substitute into $b+c=2a$ and cancel $2R$ on both sides.'], {
 'A': r'The sine rule turns sides into sines, not into cosines.',
 'C': r'The factor is upside down. From $b+c=2a$, the number $2$ stays in front of $\sin A$.',
 'D': r'The side $c$ goes with $\sin C$, not with $\cos C$.'})
E[139] = ([r'Find the third angle first. Which angle is opposite $AB$?', r'Use $\dfrac{BC}{\sin A}=\dfrac{AB}{\sin C}$.', r'Work out $\dfrac{5\sin40^\circ}{\sin80^\circ}$ on a calculator in degree mode, then compare with the four options.'], {
 'A': r'You get this result if you divide by $\sin60^\circ$. The side $AB$ is opposite the angle $C=80^\circ$.',
 'C': r'Try $\dfrac{5\sin40^\circ}{\sin80^\circ}$ again on your calculator. It is about $3.26$.',
 'D': r'The value is about $3.26$, so another option is closer than $3.1$.'})
E[140] = ([E[129][0][0], E[129][0][1], r'Substitute $\sin30^\circ=\dfrac12$ and $\sin45^\circ=\dfrac{\sqrt2}{2}$, then rationalise the denominator.'], {
 'A': r'This is $\dfrac{AB}{\sin C}$, the diameter $2R$. You still have to multiply by $\sin30^\circ$.',
 'B': r'You get this result if you take $\sin30^\circ=\dfrac{\sqrt3}{2}$. In fact $\sin30^\circ=\dfrac12$.',
 'D': r'The sines of $30^\circ$ and $45^\circ$ are $\dfrac12$ and $\dfrac{\sqrt2}{2}$. The result cannot contain $\sqrt3$.'})
E[141] = ([r'The sine rule gives $\sin A=\dfrac{a}{2R}$. So the condition about sines becomes a condition about sides.', r'$2\sin A=3\sin B=4\sin C$ is equivalent to $2a=3b=4c$.', r'$AB$ is the side $c$. Work out $4c$, then find $a$ and $b$.'], {
 'B': r'This is the semi-perimeter. Add up all three sides again.',
 'C': r'From $4c=24$, both $a$ and $b$ are whole numbers. So the perimeter cannot contain a square root.',
 'D': r'All three sides are whole numbers here, so the perimeter has no square root. Try again from $2a=3b=4c$ with $c=6$.'})
E[142] = ([r'Both sides are given in terms of $R$. Use $\dfrac{AB}{\sin C}=2R$ and $\dfrac{AC}{\sin B}=2R$.', r'From $\sin B=\dfrac{\sqrt3}{2}$ and the fact that $B$ is obtuse, you can find angle $B$.', r'Find $C$ from $\sin C=\dfrac12$, then subtract the two known angles from $180^\circ$.'], {
 'A': r'The angles $B$ and $C$ here are $120^\circ$ and $30^\circ$. Subtract their sum from $180^\circ$.',
 'C': r'$60^\circ$ is the supplementary angle of $B$. The question asks for angle $A$, which is $180^\circ-B-C$.',
 'D': r'You get this result if you take $B=60^\circ$. The question says $B$ is obtuse, so $B=120^\circ$.'})
E[143] = ([r'Turn sides into sines with the sine rule: $a=2R\sin A$, and the same for $b$ and $c$.', r'The condition $b+c=2a$ becomes $\sin B+\sin C=2\sin A$.', r'Substitute $A=30^\circ$ into the right-hand side.'], {
 'B': r'Here $\sin30^\circ=\dfrac{\sqrt3}{2}$ was used. In fact $\sin30^\circ=\dfrac12$.',
 'C': r'This is just $\sin A$. The right-hand side is $2\sin A$.',
 'D': r'This is $\cos30^\circ$. The right-hand side needs $2\sin30^\circ$.'})
E[144] = ([r'Substitute $\sin A=\dfrac{a}{2R}$, and do the same for $B$ and $C$.', r'Cancel $4R^2$ on both sides. What relation between the three sides do you get?', r"Compare it with Pythagoras' theorem: which side plays the part of the hypotenuse?"], {
 'B': r'The relation is $a^2+b^2=c^2$, so $c$ is the hypotenuse. The right angle is opposite $c$, not opposite $a$.',
 'C': r'The relation $a^2+b^2=c^2$ does not make any two sides equal. A triangle with sides $3$, $4$, $5$ is an example.',
 'D': r'In an equilateral triangle the three sines are equal, so the left side is twice the right side. The condition is not met.'})
E[145] = ([r'The sine rule gives $\sin A=\dfrac{a}{2R}$ and $\sin B=\dfrac{b}{2R}$. The condition becomes $a=2b\cos C$.', r'Substitute $\cos C=\dfrac{a^2+b^2-c^2}{2ab}$ from the cosine rule.', r'Multiply both sides by $a$ and cancel $a^2$. Which two sides are equal?'], {
 'A': r'If $C=90^\circ$ then $\cos C=0$, which forces $\sin A=0$. That cannot happen in a triangle.',
 'B': r'Try $A=90^\circ$, $B=30^\circ$ and $C=60^\circ$: the left side is $1$, but the right side is only $\dfrac12$.',
 'D': r'An equilateral triangle does fit, but the condition is not enough to prove it. A right-angled isosceles triangle with its right angle at $A$ fits too.'})
E[146] = ([r'$A+B$ is supplementary to $C$, so $\tan C=-\tan(A+B)$.', r'Find $\sin C$ from $\tan C$. Angle $C$ is in a triangle, so $\sin C>0$.', r'The side $AB$ is opposite angle $C$. Use $\dfrac{AB}{\sin C}=2R$.'], {
 'A': r'A diameter cannot be shorter than a chord, so $R$ must be at least $5$. This value is only about $1.8$.',
 'B': r'Here $AB$ was multiplied by $\dfrac13$. In the sine rule, the side $AB$ is divided by $\sin C$.',
 'C': r'This is $2\sin C$. You still have to divide $AB$ by this value.'})
E[147] = ([r'$A+B$ is supplementary to $C$, so $\cot C=-\cot(A+B)$.', r'Use $1+\cot^2C=\dfrac{1}{\sin^2C}$ to find $\sin C$.', r'The side $AB$ is opposite angle $C$. Use $\dfrac{AB}{\sin C}=2R$.'], {
 'B': r'Here $\dfrac{AB}{2}$ was multiplied by $\sin C$. The sine rule needs division by $\sin C$.',
 'C': r'Work out $\sin C$ again: from $\cot C=-\dfrac13$ we get $\dfrac{1}{\sin^2C}=1+\dfrac19=\dfrac{10}{9}$.',
 'D': r'A diameter cannot be shorter than the chord $AB=12$, so $R$ must be at least $6$. $3\sqrt2$ is only about $4.2$.'})
E[148] = ([r'Find angle $A$ first. The side $BC$ is opposite it.', r'$AB$ is opposite angle $C$, so $\dfrac{AB}{\sin C}=\dfrac{BC}{\sin A}$.', r'Work out $\dfrac{5\sin40^\circ}{\sin20^\circ}$ on a calculator in degree mode, then round to the nearest unit.'], {
 'A': r'Check the angle $A=180^\circ-120^\circ-40^\circ=20^\circ$ again, and make sure your calculator is in degree mode.',
 'B': r'The quotient $\dfrac{5\sin40^\circ}{\sin20^\circ}$ is about $9.4$. Try each sine value again on your calculator.',
 'D': r'The value is about $9.397$. The first decimal is $3$, so we round down.'})
E[149] = (E[131][0], {'A': E[131][1]['D'], 'C': E[131][1]['A'], 'D': E[131][1]['C']})
E[150] = ([r'The left-hand side is $a^2$. Which angle is opposite the side $a$?', r'That opposite angle is the one that appears in the last term.', r'Now the sign of the last term: when that angle is acute, is $a^2$ less or greater than $b^2+c^2$?'], {
 'A': E[127][1]['C'],
 'C': r'The angle in the formula must be opposite the side $a$. Angle $C$ is opposite the side $c$.',
 'D': r'The angle in the formula must be opposite the side $a$. Angle $B$ is opposite the side $b$.'})
E[151] = ([r'Angle $A$ lies between the two known sides $b$ and $c$.', r'Use $a^2=b^2+c^2-2bc\cos A$.', r'Substitute to get $a^2$, then take the square factor out of the square root.'], {
 'B': r'$(3\sqrt{12})^2=108$, which is more than $6^2+8^2=100$. Angle $A$ is acute, so $a^2$ must be less than $100$.',
 'C': r'Here $2bc\cos A$ was added instead of subtracted.',
 'D': r'Work out the last term again: $2\cdot6\cdot8\cdot\cos60^\circ=48$, then subtract it from $100$.'})
E[152] = ([r'You need the side $b$, which is opposite the known angle $B$.', r'Use $b^2=a^2+c^2-2ac\cos B$.', r'Substitute to get $b^2$, then remember to take the square root.'], {
 'B': r'Two things need fixing: subtract $2ac\cos B$ instead of adding it, and take the square root.',
 'C': r'This is $b^2$. You still have to take the square root.',
 'D': r'Here $2ac\cos B$ was added instead of subtracted.'})
E[153] = ([r'The sides $a$ and $b$ are fixed. Write the area in terms of $a$, $b$ and angle $C$.', r'$S=\dfrac12ab\sin C$ is largest when $\sin C$ is largest.', r'From $0^\circ$ to $180^\circ$, what is the largest value of sine, and at which angle is it reached?'], {
 'A': r'$\sin60^\circ=\dfrac{\sqrt3}{2}$ is still less than $1$, so the area is not the largest.',
 'C': r'$\sin150^\circ$ is only $\dfrac12$. The more obtuse the angle, the flatter the triangle.',
 'D': r'$\sin120^\circ=\dfrac{\sqrt3}{2}$ is still less than $1$, so the area is not the largest.'})
E[154] = ([r'From the area and the two sides you can find $\sin A$.', r'Use $\sin^2A+\cos^2A=1$ to find $\cos A$. Since $A$ is acute, $\cos A>0$.', r'Apply the cosine rule to the side $BC$.'], {
 'A': r'Try again: $\sin A=\dfrac{2\cdot12}{5\cdot8}=\dfrac35$, so $\cos A=\dfrac45$. Then $BC^2=89-64$.',
 'B': r'$BC=4$ would mean $BC^2=16$. But $5^2+8^2=89$ and $2\cdot5\cdot8\cdot\dfrac45=64$.',
 'D': r'$(3\sqrt2)^2=18$ does not fit. Check $\cos A=\dfrac45$ and the product $2\cdot5\cdot8\cdot\dfrac45=64$ again.'})
E[155] = ([r'The diagonal $BD$ cuts the rhombus into two congruent triangles.', r'The area of triangle $ABD$ is $\dfrac12\cdot AB\cdot AD\cdot\sin\widehat{BAD}$.', r'Substitute $AB=AD=a$ and the value of $\sin30^\circ$, then double the result.'], {
 'A': r'This is only the area of triangle $ABD$. The rhombus is made of two such triangles.',
 'C': r'$\cos30^\circ$ was used here. The area formula needs $\sin30^\circ$.',
 'D': r'$a^2$ is the area of a square with side $a$. You still have to multiply by $\sin30^\circ$.'})
E[156] = ([r'Angle $C$ lies between the two known sides $BC$ and $AC$.', r'Use $AB^2=AC^2+BC^2-2\cdot AC\cdot BC\cdot\cos C$.', r'$\cos150^\circ=-\dfrac{\sqrt3}{2}$, so the last term becomes an addition.'], {
 'B': r'Angle $C$ is obtuse, so $AB$ must be the longest side. $\sqrt3$ is even shorter than $AC=2$.',
 'C': r'$AB$ must be shorter than the other two sides together, that is, less than $2+\sqrt3$. So $10$ is impossible.',
 'D': r'You get this result if you take $\cos150^\circ=\dfrac{\sqrt3}{2}$. The cosine of an obtuse angle must be negative.'})
E[157] = ([r"With three known sides, Heron's formula is the shortest way.", r'Work out the semi-perimeter $p$ first.', r'Substitute into $\sqrt{p(p-AB)(p-BC)(p-CA)}$. You can leave the result under the square root.'], {
 'B': r'Work out each factor again with $p=7$: the three differences are $4$, $2$ and $1$.',
 'C': r'The area is $\sqrt{7\cdot4\cdot2\cdot1}$, slightly more than $7$. A result of $6$ is too low.',
 'D': r'$8^2=64$, but $7\cdot4\cdot2\cdot1$ is only $56$. The area must be a little less than $8$.'})
E[158] = ([r'Angle $B$ lies between the two known sides $a$ and $c$.', r'Use $S=\dfrac12ac\sin B$.', r'Supplementary angles have equal sines, so $\sin150^\circ=\sin30^\circ$.'], {
 'A': E[120][1]['C'], 'C': half, 'D': E[120][1]['D']})
E[159] = ([r'There is a relation between a median and the three sides: $m_a^2=\dfrac{b^2+c^2}{2}-\dfrac{a^2}{4}$.', r'Write this relation for all three medians. Treat $a^2$, $b^2$, $c^2$ as three unknowns.', r'Another way: a triangle whose sides equal the three medians has area $\dfrac34S$. Here $9$, $12$, $15$ is a Pythagorean triple.'], {
 'B': r'This is twice the area you need. Check the factor $\dfrac12$ in the area formula again.',
 'C': r'This is the area of the triangle whose sides are the three medians. The area you need is $\dfrac43$ times this number.',
 'D': r'This is the product of two medians, $9\cdot12$, not yet the area of triangle $ABC$.'})
E[160] = ([r'Angle $A$ lies between the two known sides $AB$ and $AC$.', r'Use $S=\dfrac12\cdot AB\cdot AC\cdot\sin A$.', r'$\sin120^\circ=\sin60^\circ=\dfrac{\sqrt3}{2}$. Remember that $a\cdot a=a^2$.'], {
 'A': r'This is only the product of the two sides. You still have to multiply by $\dfrac12\sin120^\circ$.',
 'C': r'This is half of the area you need. Perhaps the factor $\dfrac12$ was used twice.',
 'D': r'The factor $\sin120^\circ$ is missing.'})
E[161] = ([r'Which formula links the area with the inradius?', r'$S=pr$, where $p$ is the semi-perimeter.', r'The question gives the whole perimeter. Halve it before multiplying by $r$.'], {
 'A': r'Here the whole perimeter was multiplied by $r$. The formula uses the semi-perimeter.',
 'B': r'Here the perimeter was halved twice. Just multiply the semi-perimeter by $r$.',
 'D': r'Here the perimeter was doubled. The formula needs the semi-perimeter.'})
E[162] = ([r'Compare $3^2+4^2$ with $5^2$. What is special about this triangle?', r'Work out the area $S$ and the semi-perimeter $p$.', r'Use $r=\dfrac{S}{p}$.'], {
 'B': r'Work out both quantities again: the semi-perimeter $p=\dfrac{3+4+5}{2}$ and the area $S=\dfrac{3\cdot4}{2}$.',
 'C': r'This is the ratio $\dfrac{AC}{BC}$, which is $\sin B$. The radius you need is $\dfrac{S}{p}$.',
 'D': r'This is the ratio $\dfrac{AB}{AC}$, which is $\tan C$. The radius you need is $\dfrac{S}{p}$.'})
E[163] = ([r'The triangle has a right angle at $A$, so its area can be found in two ways.', r'Those two ways give $AB\cdot AC=AH\cdot BC$.', r"Find $BC$ with Pythagoras' theorem, then rationalise the denominator."], {
 'A': r'Look at the product $6\sqrt2\cdot3\sqrt3$ again. The coefficient is $6\cdot3=18$, not $6:3=2$.',
 'B': r'This is half of the altitude. $AH\cdot BC$ is exactly $AB\cdot AC$, so there is no need to halve again.',
 'C': r'Check the coefficient when you simplify $\dfrac{18\sqrt6}{3\sqrt{11}}$. It comes from $18:3$.'})
E[164] = ([r"Find the area $S$ with Heron's formula first.", r'The formula $S=\dfrac{abc}{4R}$ links the area with the circumradius.', r'Rearrange to $R=\dfrac{abc}{4S}$ and substitute. Finally, rationalise the denominator.'], {
 'B': r'The number $4$ in the denominator of $R=\dfrac{abc}{4S}$ is missing.',
 'C': r'The fraction is upside down. The radius is $\dfrac{abc}{4S}$, not $\dfrac{4S}{abc}$.',
 'D': r'Here the product was divided by $2S$. The correct denominator is $4S$.'})
E[165] = ([r'With three known sides you can find the area $S$.', r"Use Heron's formula with the semi-perimeter $p=7$.", r'From $S=\dfrac12bc\sin A$ we get $\sin A=\dfrac{2S}{bc}$.'], {
 'A': r'The factor $2$ is missing. From $S=\dfrac12bc\sin A$ we have $\sin A=\dfrac{2S}{bc}$.',
 'C': r'Work out the area again: $S=\sqrt{7\cdot1\cdot2\cdot4}=2\sqrt{14}$, then substitute it into $\dfrac{2S}{bc}$.',
 'D': r'The fraction is upside down. This value is even greater than $1$, so it cannot be the sine of an angle.'})
near166 = r'A small difference like this usually comes from rounding too early. Keeping all the digits gives $CH\approx28.29$.'
E[166] = ([r'$CH$ is the altitude to the side $AB$. To find it you need the area and the length of $AB$.', r'The area is $\dfrac12\cdot AC\cdot BC\cdot\sin C$. Find the side $AB$ with the cosine rule.', r'$CH=\dfrac{2S}{AB}$. Keep the full value on your calculator and round only at the last step.'], {'A': near166, 'B': near166, 'D': near166})
near167 = r'A small difference like this usually comes from rounding too early. Keeping all the digits gives $r\approx13.45$, closest to $13.4$ among the four options.'
E[167] = ([r'Find angle $A$ first, then use the sine rule to get $b$ and $c$.', r'Work out the area $S=\dfrac12ab\sin C$ and the semi-perimeter $p$.', r'$r=\dfrac{S}{p}$. Keep the full value on your calculator and round only at the last step.'], {'A': near167, 'B': near167, 'C': near167})
E[168] = ([r'An equilateral triangle has three equal sides. Write the side $a$ in terms of $R$ and $\sin A$.', r'Use $S=\dfrac{abc}{4R}$ with $a=b=c$.', r'Substitute $a=2R\sin A$ into $\dfrac{a^3}{4R}$ and simplify.'], {
 'A': r'The sine rule gives $a=2R\sin A$. Here cosine was used instead of sine.',
 'C': r'Work out the coefficient again: $(2R)^3=8R^3$, and dividing by $4R$ leaves $2R^2$.',
 'D': r'An area must be proportional to $R^2$. Perhaps the division by $R$ was left out.'})
E[169] = ([r'Let $p$ be the semi-perimeter. Which formula links $S$, $p$ and $r$?', r'Rearrange $S=pr$ to get $r$.', r"Replace $S$ with Heron's formula."], {
 'B': r'The denominator must be the semi-perimeter $p$, not the whole perimeter $a+b+c$.',
 'C': r"Heron's formula also has the factor $p$ under the square root.",
 'D': r'There is an extra factor of $2$. The inradius is $\dfrac{S}{p}$.'})
E[170] = ([r'Which side is opposite the smallest angle?', r'Work out the cosine of that angle from the three sides.', r'Once you have the cosine, use $\sin^2x+\cos^2x=1$. An angle in a triangle has a positive sine.'], {
 'B': r'This is the cosine of the smallest angle. The question asks for its sine.',
 'C': r'A sine of $\dfrac12$ goes with the angle $30^\circ$. The angle here has cosine $\dfrac78$, so it is not a special angle.',
 'D': r'Work out the subtraction $1-\dfrac{49}{64}$ again. The numerator is $64-49$.'})
E[171] = ([r'Write the side $a$ in terms of $b$ and $c$ with the cosine rule.', r'Write the area in two ways: $\dfrac12bc\sin A$ and $\dfrac12a\cdot h_a$.', r'This gives $h_a=\dfrac{bc\sin A}{a}$. Now substitute $a$ and $\sin60^\circ$.'], {
 'A': r'The sign before $bc$ under the square root must be a minus, because $\cos60^\circ$ is positive.',
 'C': r'Here $\sin60^\circ=\dfrac12$ was used. In fact $\sin60^\circ=\dfrac{\sqrt3}{2}$.',
 'D': r'The factor $\sin60^\circ$ is missing from the numerator.'})
E[172] = ([r"With three known sides, use Heron's formula.", r'Work out the semi-perimeter $p$ first.', r'Work out $\sqrt{p(p-20)(p-28)(p-32)}$ on a calculator, then round to one decimal place.'], {
 'A': r"With $p=40$, Heron's formula gives $\sqrt{40\cdot20\cdot12\cdot8}$. Try this square root again on your calculator.",
 'B': r'This is $\dfrac12\cdot20\cdot32$. It only works when those two sides are perpendicular.',
 'D': r'This is $\dfrac12\cdot20\cdot28$. It only works when those two sides are perpendicular.'})
am = r'Try again with $\cos B=\dfrac{11}{16}$: then $AM^2=36+16-33$.'
E[173] = ([r'Angle $B$ is shared by the triangles $ABC$ and $ABM$.', r'Find $\cos B$ from the three sides of triangle $ABC$.', r'Apply the cosine rule to triangle $ABM$, with $AB=6$ and $BM=4$.'], {'A': am, 'B': am, 'C': am})
E[174] = ([E[151][0][0], r'Use $a^2=b^2+c^2-2bc\cos A$ with the given $\cos A$.', E[151][0][2]], {
 'B': r'Work it out again: $7^2+5^2=74$ and $2\cdot7\cdot5\cdot\dfrac45=56$. Subtract, then take the square root.',
 'C': r'$a^2$ is a whole number here, equal to $74-56$. Just take the square root of that number.',
 'D': r'If $a=6$ then $a^2=36$. But $74-56$ is much smaller.'})
E[175] = ([r'$A+B$ is supplementary to $C$, so $\cos C=-\cos(A+B)$.', r'Angle $C$ lies between $AC$ and $BC$. Use the cosine rule for the side $AB$.', r'$\cos C$ is positive, so $AB^2$ is less than $4^2+5^2$.'], {
 'A': r'Here $\cos C=-\dfrac18$ was used. Supplementary angles have opposite cosines, so $\cos C=\dfrac18$.',
 'B': E[130][1]['C'],
 'C': r'$(5\sqrt2)^2=50$, which is more than $4^2+5^2=41$. Angle $C$ is acute, so $AB^2$ must be less than $41$.'})
E[176] = ([r'$\cot C$ is positive, so angle $C$ is acute. Use $\cot C=2$ to find $\tan C$.', r'Use $\dfrac{1}{\cos^2C}=1+\tan^2C$ to find $\cos C$.', r'Apply the cosine rule to the side $AB$, with $\cos C=\dfrac{2}{\sqrt5}$.'], {
 'A': r'$AB$ must be less than $AC+BC=3+\sqrt5$, about $5.2$. So $6$ is impossible.',
 'C': r'Work out the last term again: $2\cdot3\cdot\sqrt5\cdot\dfrac{2}{\sqrt5}=12$. Then subtract it from $14$ and take the square root.',
 'D': r'$2\sqrt{10}$ is about $6.3$, more than the other two sides together. That cannot happen in a triangle.'})
E[177] = ([E[173][0][0], E[173][0][1], r'Apply the cosine rule to triangle $ABM$, with $AB=6$ and $BM=8$.'], {
 'A': r'This is $AM^2$. You still have to take the square root.',
 'B': r'This is half of $AM^2$. You need the square root, not half.',
 'D': r'Check the subtraction again: $AM^2=36+64-66$.'})
E[178] = ([r'The rim of the plate is the circumcircle of triangle $ABC$.', r'$AB$ is opposite angle $ACB$. Use $\dfrac{AB}{\sin C}=2R$.', r'Work out $\dfrac{9.5}{2\sin60^\circ}$ on a calculator and round the result.'], {
 'B': r'The diameter of the plate is $\dfrac{9.5}{\sin60^\circ}$, only about $11$ cm. The radius cannot be as large as $18$ cm.',
 'C': r'This is the diameter. You still have to halve it.',
 'D': r'This is the length of the chord $AB$. The radius equals $AB$ only when angle $ACB$ is $30^\circ$ or $150^\circ$.'})
E[180] = ([r'Find $AC$ with the cosine rule, then add the three sides.', r'The area is $\dfrac12\cdot AB\cdot BC\cdot\sin\widehat{ABC}$.', r'Keep the two apart: $AC$ needs $\cos60^\circ$, while the area needs $\sin60^\circ$.'], {
 'A': r'The perimeter is right. In the area, $\sin60^\circ=\dfrac12$ was used, but the correct value is $\dfrac{\sqrt3}{2}$.',
 'C': r'The area is right. The perimeter is the sum $2+3+\sqrt7$, not the product $5\cdot\sqrt7$.',
 'D': r'$\sqrt{19}$ appears if you add $2\cdot2\cdot3\cdot\cos60^\circ$ instead of subtracting it. The area also needs $\sin60^\circ=\dfrac{\sqrt3}{2}$.'})
E[181] = ([r'Triangle $ABE$ has a right angle at $B$. Use it to find $AE$, then $AF$.', r'In triangle $ADF$ you know $AD$ and $AF$. You also need the cosine of angle $DAF$.', r'Since $AD\parallel BC$, angle $DAE$ equals angle $AEB$. Find its cosine in the right-angled triangle $ABE$.'], {
 'B': r'This is the length of $AF$, half of $AE$. The question asks for $DF$.',
 'C': r'This is the altitude of an equilateral triangle with side $a$. There is no equilateral triangle in this figure.',
 'D': r'This is the distance from $F$ to the side $DC$. The segment $DF$ is slanted, so it is longer.'})
E[182] = ([r'Let $G$ be the centroid. Since $BM\perp CN$, triangle $GBC$ has a right angle at $G$.', r'Substitute $GB=\dfrac23BM$ and $GC=\dfrac23CN$ into $GB^2+GC^2=BC^2$ to get $b^2+c^2=5a^2$.', r'Combine this with the cosine rule to find $bc$ and $b+c$, then use $r=\dfrac{S}{p}$.'], {
 'A': r'The denominator comes from the semi-perimeter, a sum of positive numbers. So $\sqrt3$ must have a plus sign.',
 'B': r'This value is about $12$, larger than the side $BC=4$. The inradius cannot be that large.',
 'D': r'The sign under the square root is not right. We need $(b+c)^2=b^2+c^2+2bc$, so it must be a plus.'})
E[183] = ([r'The rim of the well is the circumcircle of triangle $ABC$.', r'$BC$ is opposite angle $BAC$, so $2R=\dfrac{BC}{\sin145^\circ}$.', r'Find $R$, then substitute it into $\pi R^2$. Round only at the last step.'], {
 'A': r'The radius of the well is about $4.36$ m, so $R^2$ is already about $19$. Multiplying by $\pi$ must give nearly $60$.',
 'B': r'The radius of the well is about $4.36$ m. Try squaring this number again and multiplying by $\pi$.',
 'C': r'Here the diameter was used instead of the radius, so the area is four times too large.'})
E[184] = ([r'Which angle is opposite the side $AC$?', r'Use $\dfrac{AC}{\sin B}=2R$.', r'Work out the left-hand side with $\sin60^\circ=\dfrac{\sqrt3}{2}$, then halve it.'], {
 'A': r'A diameter cannot be shorter than the chord $AC=3$, so $R$ must be at least $1.5$. This value is only about $0.58$.',
 'B': r'This is the diameter $2R$. You still have to halve it.',
 'C': r'This is the length of the side $AC$. The radius equals $AC$ only when angle $B$ is $30^\circ$ or $150^\circ$.'})
E[185] = ([r'The question involves two sides and their opposite angles. Which rule contains exactly these four quantities?', r'In the sine rule, each side is divided by the sine of its opposite angle.', r'Check each side of the equality: is the triangle side on top, and is there a sine underneath?'], {
 'B': r'This rule uses the sine of the angle, not the cosine.',
 'C': r'The right-hand side is upside down. The side $b$ must be on top and $\sin B$ underneath.',
 'D': r'Two things need fixing: use sine instead of cosine, and put the side $b$ on top.'})
E[226] = ([r'Which angle is opposite the side $BC$?', r'Use $\dfrac{BC}{\sin A}=2R$.', r'Work out the left-hand side first. The result is the diameter, not yet the radius.'], {
 'A': r'You get this result if you take $\sin30^\circ=\dfrac{\sqrt3}{2}$. In fact $\sin30^\circ=\dfrac12$.',
 'B': r'A diameter cannot be shorter than the chord $BC=3$, so $R$ must be at least $1.5$. This value is only about $0.58$.',
 'C': r'This is $\dfrac{BC}{\sin60^\circ}$. Angle $A$ is $30^\circ$, and you still have to halve to get the radius.'})

FAM = {
 'Đây là góc đặc biệt. Bạn nhớ lại giá trị của {0}.': 'This is a special angle. Recall the value of {0}.',
 'Vẽ nửa tam giác đều: cạnh kề góc {0} bằng một nửa cạnh huyền.': 'Draw half of an equilateral triangle: the side adjacent to the {0} angle is half of the hypotenuse.',
 'Nhân {0} với giá trị vừa tìm được.': 'Multiply {0} by the value you have just found.',
 'Độ lớn đã đúng. Góc {0} là góc nhọn nên côsin của nó dương.': 'The size is right. The angle {0} is acute, so its cosine is positive.',
 'Côsin bằng {0} tại {1}. Với góc {2}, côsin bằng {3}.': 'Cosine is {0} at {1}. For the angle {2}, the cosine is {3}.',
 'Bạn chưa nhân với {0}. Số {1} mới là hệ số đứng trước.': 'You still have to multiply by {0}. The number {1} is only the coefficient in front.',
 '{0} là góc tù, nên côsin của nó mang dấu gì?': '{0} is an obtuse angle, so what sign does its cosine have?',
 'Góc bù với {0} là {1}. Dùng {2}.': 'The supplementary angle of {0} is {1}. Use {2}.',
 'Nhân {0} với {1}, nhớ giữ dấu.': 'Multiply {0} by {1}, and keep the sign.',
 'Bạn đã lấy {0}. Giá trị {1} là của {2}.': 'Here {0} was used. The value {1} belongs to {2}.',
 'Độ lớn đã đúng. Bạn còn quên đổi dấu, vì côsin của góc tù luôn âm.': 'The size is right. The sign still has to change, because the cosine of an obtuse angle is always negative.',
 '{0} là góc tù. Khi đó {1} mang dấu gì?': '{0} is an obtuse angle. What sign does {1} have then?',
 'Tìm {0} từ {1}.': 'Find {0} from {1}.',
 'Thay {0} dương và {1} âm vào biểu thức, rồi tính từng tích.': 'Substitute the positive {0} and the negative {1} into the expression, then work out each product.',
 'Có thể bạn đã lấy {0} âm. Góc tù vẫn có sin dương.': 'Perhaps {0} was taken as negative. The sine of an obtuse angle is still positive.',
 'Có thể bạn đã đổi chỗ hai giá trị. {0} là độ lớn của {1}, còn {2}.': 'Perhaps the two values were swapped. {0} is the size of {1}, while {2}.',
 'Có thể bạn đã lấy {0} dương. Đề cho {1} âm, nên tích thứ hai phải mang dấu trừ.': 'Perhaps {0} was taken as positive. The question gives a negative {1}, so the second product must have a minus sign.',
 'Góc tù có {0} và {1}.': 'An obtuse angle has {0} and {1}.',
 'Đặt {0}, khi đó {1} bằng tổng đã cho trừ {2}. Thay vào {3}.': 'Let {0}, so that {1} is the given sum minus {2}. Substitute into {3}.',
 'Phương trình bậc hai cho hai giá trị. Chọn giá trị làm {0} dương và {1} âm.': 'The quadratic equation gives two values. Choose the one that makes {0} positive and {1} negative.',
 'Đây là tử số của tổng {0}. Đề chỉ hỏi phần của {1}.': 'This is the numerator of the sum {0}. The question only asks for the part from {1}.',
 'Đây là độ lớn của phần côsin. Với góc này, {0}.': 'This is the size of the cosine part. For this angle, {0}.',
 'Đây là tổng hai độ lớn, tức {0} sau khi nhân mẫu. Đề hỏi riêng {1}.': 'This is the sum of the two sizes, that is, {0} multiplied by the denominator. The question only asks about {1}.',
 '{0} và {1} bù nhau. Sin của chúng bằng nhau, còn côsin thì sao?': '{0} and {1} are supplementary. Their sines are equal. What about their cosines?',
 '{0} nhọn nên {1}. Tính {2} từ {3}.': '{0} is acute, so {1}. Work out {2} from {3}.',
 'Thay {0} và {1} vào biểu thức.': 'Substitute {0} and {1} into the expression.',
 'Có thể bạn đã đổi dấu sin thay vì côsin. Hai góc bù nhau có sin bằng nhau, chỉ côsin đối nhau.': 'Perhaps the sign of the sine was changed instead of the cosine. Supplementary angles have equal sines; only their cosines are opposite.',
 'Có thể bạn đã đổi chỗ hai giá trị. Ở đây {0}, còn {1}.': 'Perhaps the two values were swapped. Here {0}, while {1}.',
 'Bạn đã lấy {0} dương. {1} là góc tù nên {2}.': 'Here {0} was taken as positive. {1} is an obtuse angle, so {2}.',
 'Kết quả lệch {0} đơn vị. Bạn tính lại hai tích {1} và {2} rồi cộng.': 'The result is off by {0}. Work out the two products {1} and {2} again, then add.',
 'Đặt nhân tử chung cho {0}.': 'Take out the common factor in {0}.',
 'Biểu thức trong ngoặc bằng {0}. Bạn chỉ còn thiếu tích {1}.': 'The expression in brackets equals {0}. All you still need is the product {1}.',
 'Bình phương hai vế của tổng đã cho để tìm {0}.': 'Square both sides of the given sum to find {0}.',
 'Bạn xem lại dấu. Góc này tù nên tích {0} âm, và tổng đã cho cũng âm.': 'Check the sign. This angle is obtuse, so the product {0} is negative, and the given sum is negative too.',
 'Bạn mới dùng tích {0}. Còn thiếu thừa số {1} đến từ tổng {2}.': 'Only the product {0} was used. The factor {1} from the sum {2} is still missing.',
 'Bạn đã dùng bình phương của tổng. Biểu thức cần tích {0} nhân với tổng.': 'Here the square of the sum was used. The expression needs the product {0} multiplied by the sum.',
 'Bạn xem lại dấu. Bình phương tổng lớn hơn {0}, nên tích {1} dương.': 'Check the sign. The square of the sum is greater than {0}, so the product {1} is positive.',
 'Bạn xem lại dấu. Cả tích {0} và tổng {1} ở đây đều âm.': 'Check the sign. Both the product {0} and the sum {1} are negative here.',
 'Kết quả lệch {0} đơn vị. Bạn rút gọn lại phân số trước khi nhân với hệ số ngoài ngoặc.': 'The result is off by {0}. Simplify the fraction again before multiplying by the number outside the brackets.',
 'Góc tù có côsin âm. Tính {0} từ {1}.': 'An obtuse angle has a negative cosine. Work out {0} from {1}.',
 '{0}, nên {1}.': '{0}, so {1}.',
 'Rút gọn về phân số tối giản, rồi nhớ cộng cả tử và mẫu.': 'Reduce the fraction to lowest terms, then remember to add the numerator and the denominator.',
 'Đây mới là tử số {0}. Đề hỏi tổng {1}.': 'This is only the numerator {0}. The question asks for the sum {1}.',
 'Đây mới là mẫu số {0}. Đề hỏi tổng {1}.': 'This is only the denominator {0}. The question asks for the sum {1}.',
 '{0} là mẫu chung của {1} và {2}. Khi chia hai phân số, mẫu này bị triệt tiêu.': '{0} is the common denominator of {1} and {2}. It cancels when you divide one fraction by the other.',
 '{0} là góc nhọn. Hai góc bù nhau có sin bằng nhau và côsin đối nhau.': '{0} is acute. Supplementary angles have equal sines and opposite cosines.',
 'Viết biểu thức theo riêng {0}, nhờ {1}.': 'Write the expression in terms of {0} only, using {1}.',
 'Từ {0}, tìm {1} và {2} rồi thay số. Nhớ rút gọn phân số.': 'From {0}, find {1} and {2}, then substitute. Remember to simplify the fraction.',
 'Bạn mới tính {0}. Số hạng còn lại dương vì {1} âm, nên phải cộng thêm.': 'This is only {0}. The other term is positive because {1} is negative, so it has to be added.',
 'Đặt {0} và {1}. Đề đã cho {2}, còn diện tích cho thêm điều gì?': 'Let {0} and {1}. The question gives {2}. What else does the area tell you?',
 '{0} bằng diện tích, nhờ đó tìm được tích {1}.': '{0} equals the area, which gives you the product {1}.',
 'Hai số có tổng và tích đã biết là nghiệm của một phương trình bậc hai. Chọn nghiệm lớn cho {0}.': 'Two numbers with a known sum and product are the roots of a quadratic equation. Take the larger root for {0}.',
 'Đây là hiệu {0}. Bạn còn phải kết hợp với tổng để tìm {1}.': 'This is the difference {0}. You still have to combine it with the sum to find {1}.',
 'Đây là độ dài {0}. Đề cho {1} ngắn hơn {2}, nên {3} là nghiệm lớn.': 'This is the length of {0}. The question says that {1} is shorter than {2}, so {3} is the larger root.',
 'Đây là tổng {0}. Bạn cần tách tổng này thành hai cạnh.': 'This is the sum {0}. You need to split it into the two sides.',
 'Áp dụng định lí côsin cho cạnh {0} để có phương trình bậc hai ẩn {1}.': 'Apply the cosine rule to the side {0} to get a quadratic equation in {1}.',
 'Phương trình có hai nghiệm dương, ứng với hai tam giác. Theo định lí Viète, tổng hai nghiệm bằng {0}.': "The equation has two positive roots, one for each triangle. By Vieta's formulas, the sum of the roots is {0}.",
 'Mỗi diện tích là {0}. Khi cộng lại, bạn chỉ cần tổng hai độ dài {1}.': 'Each area is {0}. To add the areas, you only need the sum of the two lengths {1}.',
 'Tổng hai độ dài {0} là {1} với {2} bằng số này. Bạn còn phải tính sang diện tích.': 'The sum of the two lengths {0} is {1} with {2} equal to this number. You still have to turn it into an area.',
 'Kết quả này bằng một nửa đáp số. Bạn kiểm tra xem có chia đôi thừa một lần không.': 'This is half of the value you need. Check whether you halved once too often.',
 'Kết quả này gấp đôi đáp số. Có thể bạn quên một hệ số {0}: công thức diện tích và {1} đều cho {2}.': 'This is twice the value you need. Perhaps one factor {0} is missing: the area formula and {1} each give {2}.',
 'Kết quả lệch {0} đơn vị. Bạn tính lại {1} rồi nhân với tổng hai độ dài {2}.': 'The result is off by {0}. Work out {1} again, then multiply by the sum of the two lengths {2}.',
 'Tính góc {0} trước.': 'Find angle {0} first.',
 'Đặt {0}. Theo định lí sin, mỗi cạnh bằng {1} nhân với sin của góc đối diện.': 'Let {0}. By the sine rule, each side equals {1} times the sine of its opposite angle.',
 'Viết {0} theo {1} để tìm {2}, rồi tính tổng ba bình phương.': 'Write {0} in terms of {1} to find {2}, then work out the sum of the three squares.',
 'Đây là hiệu {0} mà đề đã cho. Đề hỏi tổng ba bình phương.': 'This is the difference {0} given in the question. The question asks for the sum of the three squares.',
 'Bạn mới cộng hai bình phương. Còn thiếu bình phương của một cạnh nữa.': 'Only two squares were added. The square of one more side is missing.',
 'Kết quả lệch {0} đơn vị. Bạn cộng lại ba bình phương sau khi tìm được {1}.': 'The result is off by {0}. Add the three squares again once you have {1}.',
 'Đây là {0}. Bạn còn thiếu {1}.': 'This is {0}. The term {1} is still missing.',
 'Bạn thử lại: {0} và {1}. Với kết quả này, tích hai cạnh chưa khớp.': 'Check it: {0} and {1}. With this value, the product of the two sides does not fit.',
}
