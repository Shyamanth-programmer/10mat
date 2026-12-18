// Original, parameterised, offline practice questions. No external services.
const MATH_SKILLS = (() => {
 const rng=(lo,hi)=>lo+Math.floor(Math.random()*(hi-lo+1));
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const fmt=n=>Number.isInteger(n)?String(n):String(+n.toFixed(5));
 const frac=(a,b)=>{let g=gcd(Math.abs(a),Math.abs(b));return b/g===1?String(a/g):a/g+'/'+b/g};
 const signed=n=>n<0?' − '+Math.abs(n):' + '+n;
 const q=(skill,prompt,answer,hints,solution,kind='number')=>({skill,prompt,answer:String(answer),hints,solution,kind});
 function generate(ch,l){
  let a=rng(2,9),b=rng(2,9),c=rng(2,8),n=rng(5,18),t=rng(2,6),m=rng(2,5),u=rng(1,5);
  switch(ch){
   case 1:{let x=a*t,y=b*t,g=gcd(x,y);
    if(l===1)return q('HCF','Find the HCF of '+x+' and '+y+'.',g,['Find the common factors.','Use repeated division or factorisation.'],'HCF('+x+', '+y+') = '+g+'. Both numbers divide exactly by '+g+'.');
    if(l===2)return q('LCM','Two alarms ring every '+x+' and '+y+' minutes. After how many minutes will they ring together?',x*y/g,['Find when both intervals have a common multiple.','LCM = product ÷ HCF.'],'HCF = '+g+'; LCM = '+x+' × '+y+' ÷ '+g+' = '+x*y/g+' minutes.');
    return q('HCF–LCM identity','Two numbers have HCF '+g+' and LCM '+x*y/g+'. One number is '+x+'. Find the other.',y,['The product of two positive integers equals HCF × LCM.','Divide that product by the known number.'],'Other number = '+g+' × '+x*y/g+' ÷ '+x+' = '+y+'.');
   }
   case 2:{let r=a,s=-b,sm=r+s,p=r*s;
    if(l===1)return q('Zeros','Find the zeros of x²'+signed(-sm)+'x'+signed(p)+' = 0.',[r,s].join(', '),['Find two numbers whose sum is '+sm+' and product is '+p+'.','Write (x − '+r+')(x + '+b+').'],'The factors are (x − '+r+')(x + '+b+'); zeros are '+r+' and '+s+'.','pair');
    if(l===2)return q('Coefficient relationships','The zeros of '+c+'x² + kx'+signed(c*p)+' are '+r+' and '+s+'. Find k.',-c*sm,['Sum of zeros = −k/'+c+'.','Multiply the sum '+sm+' by −'+c+'.'],'k = −'+c+' × ('+sm+') = '+(-c*sm)+'.');
    return q('Polynomial construction','A monic quadratic has zeros '+r+' and '+s+'. What is its coefficient of x?',-sm,['For monic polynomial x² + Bx + C, B = −(sum of zeros).','Add the two zeros.'],'B = −('+r+' + ('+s+')) = '+(-sm)+'. Polynomial: x²'+signed(-sm)+'x'+signed(p)+'.');
   }
   case 3:
    if(l===1)return q('Elimination','Solve x + y = '+(a+b)+' and x − y = '+(a-b)+'. Enter x, y in that order.',a+', '+b,['Add the equations.','2x = '+2*a+'; substitute x back.'],'x = '+a+', y = '+b+'. Both equations are satisfied.','ordered');
    if(l===2)return q('Word problems',t+' pens and '+(t+1)+' pencils cost ₹'+(t*a+(t+1)*b)+'. '+(t+1)+' pens and '+t+' pencils cost ₹'+((t+1)*a+t*b)+'. Find the price of one pen (₹).',a,['Let x and y be the prices.','Subtract the first equation from the second to get x − y = '+(a-b)+'. Substitute into either equation.'],'Solving gives pen = ₹'+a+' and pencil = ₹'+b+'.');
    return q('Consistency','For '+a+'x + '+b+'y = '+c+' and '+a*t+'x + ky = '+c*t+' to have infinitely many solutions, find k.',b*t,['All coefficients must be proportional.','The second equation is '+t+' times the first.'],'k = '+b+' × '+t+' = '+b*t+'.');
   case 4:
    if(l===1)return q('Factorisation','Solve x² − '+(a+b)+'x + '+a*b+' = 0.',a+', '+b,['Find factors of '+a*b+' summing to '+(a+b)+'.','Factor into (x − '+a+')(x − '+b+').'],'Roots: '+a+' and '+b+'.','pair');
    if(l===2)return q('Quadratic modelling','A rectangle has area '+a*(a+t)+' cm². Its length exceeds breadth by '+t+' cm. Find breadth (cm).',a,['Let breadth = x; length = x + '+t+'.','x² + '+t+'x − '+a*(a+t)+' = 0.'],'(x − '+a+')(x + '+(a+t)+') = 0. Breadth must be positive: '+a+' cm.');
    return q('Discriminant','Find the positive k for which x² − 2kx + '+a*a+' = 0 has equal real roots.',a,['Equal real roots require D = 0.','4k² − '+4*a*a+' = 0.'],'k² = '+a*a+'; positive k = '+a+'.');
   case 5:
    if(l===1)return q('Nth term','Find term '+n+' of the AP '+a+', '+(a+b)+', '+(a+2*b)+', …',a+(n-1)*b,['Find the common difference.','aₙ = a + (n − 1)d.'],'aₙ = '+a+' + '+(n-1)+' × '+b+' = '+(a+(n-1)*b)+'.');
    if(l===2)return q('AP sum','A student saves ₹'+a*10+' in week 1, increasing savings by ₹'+b*10+' each week. Total after '+n+' weeks (₹)?',n*(2*a+(n-1)*b)*5,['Savings form an AP.','Sₙ = n[2a + (n − 1)d]/2.'],'S = '+n+'/2 × ['+20*a+' + '+(n-1)+' × '+10*b+'] = ₹'+n*(2*a+(n-1)*b)*5+'.');
    return q('Recovering AP','An AP has 4th term '+(a+3*b)+' and 9th term '+(a+8*b)+'. Find the first term.',a,['Subtract a+3d from a+8d.','5d = '+5*b+'; then use the 4th term.'],'d = '+b+'; a = '+(a+3*b)+' − 3 × '+b+' = '+a+'.');
  }
 }
 // Geometry, trigonometry and data chapters use separate constructive templates.
 function geometry(ch,l){
  let a=rng(2,9),b=rng(2,8),t=rng(2,6),n=rng(4,12),r=rng(2,7),h=rng(3,10);
  switch(ch){
   case 6:
    if(l===1)return q('Similar triangles','Two similar triangles have corresponding sides '+a+' cm and '+a*t+' cm. What is the ratio of their areas (smaller/larger)?',frac(1,t*t),['Area ratio equals the square of the side ratio.','Square 1/'+t+'.'],'Area ratio = 1/'+t+'² = '+frac(1,t*t)+'.');
    if(l===2)return q('Basic proportionality theorem','D is on AB and E on AC in triangle ABC, with DE ∥ BC. AD = '+a+', DB = '+a*t+', AE = '+b+'. Find EC.',b*t,['BPT: AD/DB = AE/EC.','1/'+t+' = '+b+'/EC.'],'EC = '+b+' × '+t+' = '+b*t+'.');
    return q('Similarity reasoning','A '+a+' m pole casts a '+b+' m shadow. At the same time a tower casts a '+b*t+' m shadow. Find the tower height (m).',a*t,['Sun rays make the same angle; triangles are similar.','Height ratio = shadow ratio.'],'Height = '+a+' × '+b*t+'/'+b+' = '+a*t+' m.');
   case 7:
    if(l===1)return q('Distance formula','Find the distance between ('+a+', '+b+') and ('+(a+3*t)+', '+(b+4*t)+').',5*t,['Subtract x- and y-coordinates.','Use √(Δx² + Δy²).'],'Distance = √('+9*t*t+' + '+16*t*t+') = '+5*t+'.');
    if(l===2)return q('Midpoint','Find the midpoint of ('+a+', '+b+') and ('+(a+2*t)+', '+(b+2*r)+'). Enter x, y.',(a+t)+', '+(b+r),['Average the coordinates separately.','x = '+(2*a+2*t)+'/2; y = '+(2*b+2*r)+'/2.'],'Midpoint = ('+(a+t)+', '+(b+r)+').','ordered');
    return q('Section formula','P divides A('+a+', '+b+') to B('+(a+3*t)+', '+(b+3*r)+') internally in ratio 1:2. Enter P as x, y.',(a+t)+', '+(b+r),['P = (2A + B)/3.','P is one third of the way from A to B.'],'P = ('+(a+t)+', '+(b+r)+').','ordered');
   case 8:
    if(l===1)return q('Trigonometric ratios','In a right triangle, opposite = '+a*t+', adjacent = '+b*t+'. Find tan θ.',frac(a,b),['tan θ = opposite/adjacent.','Cancel the common factor '+t+'.'],'tan θ = '+frac(a,b)+'.');
    if(l===2)return q('Pythagoras and trig','For acute θ, sin θ = '+(5*t)+'/'+(13*t)+'. Find cos θ.',frac(12,13),['Use sin²θ + cos²θ = 1.','cos θ = √(1 − 25/169).'],'cos θ = √(144/169) = 12/13.');
    return q('Identities','If tan θ = '+a+'/'+b+' for acute θ, find sec²θ.',frac(a*a+b*b,b*b),['1 + tan²θ = sec²θ.','Convert 1 to a fraction with denominator '+b*b+'.'],'sec²θ = 1 + '+a*a+'/'+b*b+' = '+frac(a*a+b*b,b*b)+'.');
   case 9:
    if(l===1)return q('Elevation','The angle of elevation of a tower from '+a*t+' m away is 45°. Find its height (m).',a*t,['tan 45° = 1.','Height/distance = 1.'],'Height = '+a*t+' m.');
    if(l===2)return q('Observer height','A person with eye level '+a/2+' m stands '+b*t+' m from a tower. The angle of elevation to the top is 45°. Find tower height (m).',a/2+b*t,['Find height above eye level first.','Add the eye level to the vertical difference.'],'Height = '+b*t+' + '+a/2+' = '+(a/2+b*t)+' m.');
    return q('Two observations','A tower is viewed at elevation 45° from a point. After walking '+a*t+' m directly towards it, tan of the new elevation is 2. Find tower height (m).',2*a*t,['Let original distance = height = x.','x/(x − '+a*t+') = 2.'],'x = 2x − '+2*a*t+'; height = '+2*a*t+' m.');
   case 10:
    if(l===1)return q('Equal tangents','Tangents PA and PB touch a circle from the same external point P. If PA is '+a*t+' cm, what is PB (cm)?',a*t,['Both tangents begin at the same exterior point.','Use the equal tangents theorem.'],'PB = PA = '+a*t+' cm.');
    if(l===2)return q('Tangent length','From external point P, OP = '+5*t+' cm and radius OT = '+3*t+' cm. Find tangent PT (cm).',4*t,['OT ⟂ PT.','PT² = OP² − OT².'],'PT = √('+25*t*t+' − '+9*t*t+') = '+4*t+' cm.');
    return q('Equal tangents','Tangents PA and PB from P have lengths '+a+'x + '+b+' and '+(a+t)+'x'+signed(b-t*r)+' cm. Find x.',r,['Tangents from one external point are equal.','Equate expressions and collect x terms.'],t+'x = '+t*r+'; x = '+r+'.');
   case 11:
    if(l===1)return q('Sector area','Find the area of a 90° sector of radius '+2*r+' cm. Enter the coefficient of π.',r*r,['Sector area is angle/360 × πr².','90/360 = 1/4.'],'Area = '+r*r+'π cm².');
    if(l===2)return q('Arc length','A circle of radius '+3*r+' cm has a 120° arc. Enter the coefficient of π in its length.',2*r,['Arc length = angle/360 × 2πr.','120/360 = 1/3.'],'Length = '+2*r+'π cm.');
    return q('Composite areas','A circular garden of radius '+r+' m is surrounded by a path '+t+' m wide. Enter the coefficient of π in the path area.',(r+t)**2-r*r,['Subtract the inner circle from the outer circle.','Outer radius = '+(r+t)+'.'],'Path area = π[ '+(r+t)**2+' − '+r*r+' ] = '+((r+t)**2-r*r)+'π m².');
   case 12:
    if(l===1)return q('Cylinder volume','Cylinder radius '+r+' cm, height '+h+' cm. Give the coefficient of π in its volume.',r*r*h,['V = πr²h.','Multiply r² by height.'],'V = '+r*r*h+'π cm³.');
    if(l===2)return q('Cone volume','A cone has radius '+r+' cm and height '+3*h+' cm. Give the coefficient of π in volume.',r*r*h,['V = πr²h/3.','Height is divisible by 3.'],'V = '+r*r*h+'π cm³.');
    return q('Combined solids','A cylinder of radius '+r+' cm and height '+h+' cm is topped by a hemisphere of the same radius. Give the coefficient of π in its complete volume.',frac(3*r*r*h+2*r**3,3),['Add cylinder and hemisphere volumes.','V/π = r²h + 2r³/3.'],'V = '+frac(3*r*r*h+2*r**3,3)+'π cm³.');
   case 13:
    if(l===1)return q('Mean','Find mean of '+a+', '+(a+t)+', '+(a+2*t)+', '+(a+3*t)+', '+(a+4*t)+'.',a+2*t,['Sum the values, then divide by 5.','The values are equally spaced.'],'Mean = '+(a+2*t)+'.');
    if(l===2)return q('Weighted mean','Values '+a+', '+(a+t)+', '+(a+2*t)+' occur '+b+', '+n+', '+b+' times. Find the mean.',a+t,['Mean = Σfx/Σf.','The two outer values have equal frequency.'],'Mean = '+(a+t)+'.');
    return q('Missing observation','The mean of '+n+' observations is '+a+'. After removing one observation the mean is '+(a-1)+'. Find the removed value.',a+n-1,['Original total = n × mean.','Subtract the total of the remaining n − 1 observations.'],'Removed value = '+n*a+' − '+(n-1)*(a-1)+' = '+(a+n-1)+'.');
   case 14:
    if(l===1)return q('Classical probability','A bag contains '+a+' red and '+b+' blue identical balls. Find probability of red.',frac(a,a+b),['Count favourable outcomes.','Divide by total balls.'],'P(red) = '+frac(a,a+b)+'.');
    if(l===2)return q('Complement','A bag contains '+a+' red, '+b+' blue and '+r+' green identical balls. Find probability of not blue.',frac(a+r,a+b+r),['P(not blue) = 1 − P(blue).','Count red and green balls.'],'P = '+frac(a+r,a+b+r)+'.');
    let k=rng(2,6);return q('Two dice','Two fair dice are rolled. Find probability that their sum is '+k+'.',frac(k-1,36),['There are 36 equally likely ordered pairs.','For a sum ≤ 7, the number of positive pairs is sum − 1.'],'There are '+(k-1)+' favourable pairs, so P = '+frac(k-1,36)+'.');
  }
 }
 function parse(s){s=String(s).trim().replace(/−/g,'-');if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:\s*\/\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+))?$/.test(s))return NaN;let [num,den]=s.split('/').map(Number);return den===undefined?num:den===0?NaN:num/den}
 function check(input,item){let parsePair=s=>s.replace(/[()]/g,'').split(/[,;]+/).map(parse), eq=(x,y)=>Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<=1e-7*Math.max(1,Math.abs(y));if(item.kind==='pair'||item.kind==='ordered'){let x=parsePair(input),y=parsePair(item.answer);if(x.length!==2||y.length!==2)return false;if(item.kind==='pair'){x.sort((a,b)=>a-b);y.sort((a,b)=>a-b)}return x.every((v,i)=>eq(v,y[i]))}return eq(parse(input),parse(item.answer))}
 function make(ch,l){const v=ch<=5?generate(ch,l):geometry(ch,l);return {...v,ch,level:l,id:ch+'-'+l+'-'+v.prompt}}
 return {make,check,parse};
})();
