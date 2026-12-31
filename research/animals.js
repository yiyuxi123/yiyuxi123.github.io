// Rabbit, bear, fox, cat, frog, panda. Centred on (0, 0), with no shared IDs.
function animal(i) {
  const ink = '#193651', milk = '#fffae9', snow = '#fffef9', blush = '#ff9390';
  const outline = (d, fill = 'none') => '<path d="' + d + '" fill="' + fill + '"/>';
  const paint = (d, fill) => '<path stroke="none" d="' + d + '" fill="' + fill + '"/>';
  const oval = (x,y,rx,ry,fill,edge = false) =>
    '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + fill + '" stroke="' + (edge ? ink : 'none') + '"/>';
  const pair = part => part + '<g transform="scale(-1 1)">' + part + '</g>';
  const eye = (x,y,r=3) => oval(x,y,r,r+0.75,ink) + oval(x-.75,y-1.35,1.08,1.08,'white');
  const cheeks = (x,y) => pair(oval(x,y,4,2.55,blush));
  const heart = y => '<g transform="translate(0 ' + y + ')">' +
    paint('M-3.6 -1.2 Q-3.6 -3 0 -2.7 Q3.6 -3 3.6 -1.2 C3.6 0 1.3 2 0 2.1 C-1.3 2 -3.6 0 -3.6 -1.2Z',ink) +
    outline('M0 1.5 V2.5 C-1 5.7 -4.6 5.7 -5.6 3.6 M0 2.5 C1 5.7 4.6 5.7 5.6 3.6') + '</g>';
  let face;
  switch (i) {
    case 0: // Rabbit
      face = outline('M-15 0 C-23 -9 -23 -25 -17 -27 C-11 -30 -7 -17 -6 -6 L6 -6 C7 -18 13 -30 19 -27 C25 -23 20 -8 15 0Z',snow) +
        paint('M-14 -4 C-18 -11 -19 -22 -16 -22 Q-13 -23 -10 -6Z M10 -6 Q15 -25 18 -22 C21 -20 17 -10 14 -4Z','#ffb5ae') +
        outline('M-20 1 C-18 -5 -12 -10 -3 -10 Q-4.5 -13 -2 -13 Q1 -13 3 -10 C11 -10 18 -6 20 1 C29 13 19 24 0 24 C-19 24 -29 13 -20 1Z',snow) +
        paint('M-21 10 Q-19 20 0 19 Q18 20 21 10 C20 26 -19 28 -21 10Z','#f4e7d5') +
        cheeks(15.7,10.6) + eye(-9.5,5.6) + eye(9.5,5.6) +
        outline('M-4 13 C-3 19 3 19 4 13','#ff8d8c') + heart(9.2);
      break;
    case 1: // Bear
      face = pair(oval(16.4,-15.3,9.3,9.3,'#de9047',true) + oval(16.4,-15.3,5.1,5.1,'#995741')) +
        outline('M-24 3 C-24 -11 -13 -20 0 -20 C13 -20 24 -11 24 3 C27 17 13 23 0 23 C-13 23 -27 17 -24 3Z','#ffbc62') +
        paint('M-22 9 C-15 22 15 22 22 9 C18 26 -18 26 -22 9Z','#e29649') +
        paint('M-12 -12 Q-10 -16 -2 -16 Q0 -15 -3 -14 Q-9 -13 -12 -12Z','#ffe09a') +
        cheeks(16,7) + oval(0,9.2,11,9.4,milk) + eye(-10,-.6) + eye(10,-.6) +
        oval(0,5.2,4.8,3.2,ink) + oval(-1.5,4.4,1.5,.65,'#7893a4') +
        outline('M-4.9 10.5 Q0 16 5 10.5');
      break;
    case 2: // Fox
      face = pair(outline('M3 -13 Q12 -24 20 -25 Q24 -25 21 -4 L16 2Z','#ff883b') +
        paint('M10 -12 Q14 -18 18 -20 Q20 -15 18 -7Z','#803f3e')) +
        outline('M-22 -4 Q-17 -17 0 -17 Q17 -17 22 -4 L27 2 L23 4 L26 7 Q23 13 13 16 L2 23 Q0 24 -2 23 L-13 16 Q-23 13 -26 7 L-23 4 L-27 2Z','#ff883b') +
        paint('M-24.4 7 Q-13 -1 0 8 Q13 -1 24.4 7 Q21 13 12.4 15 L1.5 22 Q0 23 -1.5 22 L-12.4 15 Q-21 13 -24.4 7Z',milk) +
        paint('M-6 -7 Q-3 -10 -1 -6 Q2 -11 6 -8 L0 1Z','#ffba60') +
        cheeks(16,7) + eye(-10.4,.2) + outline('M7 1.5 Q10 -3.6 14 0') +
        heart(10);
      break;
    case 3: // Calico cat
      face = outline('M-22 -3 Q-24 -18 -21 -23 Q-19 -26 -7 -15 Q0 -17 7 -15 Q19 -26 21 -23 Q24 -18 22 -3 C30 12 17 22 0 22 C-17 22 -30 12 -22 -3Z',milk) +
        paint('M-21 -4 Q-23 -18 -20 -22 Q-18 -23 -8 -14 Q-4 -15 -2 -14 C-1 -4 -9 1 -22 0Z','#ffac54') +
        paint('M7 -14 Q19 -24 20 -22 Q23 -17 21 -3 L22 0 Q15 4 10 -3 Q5 -6 7 -14Z','#7893a9') +
        pair(paint('M11 -13 Q15 -17 18.6 -18 Q20 -14 19 -8Z','#ffa9a1')) +
        paint('M-9 -13 L-6 -14 L-7 -6Z M-15 -9 L-12 -11 L-12 -5Z','#ce7139') +
        eye(-10,1.3) + eye(10,1.3) + cheeks(15.2,7.4) +
        pair(outline('M20 6 L28 4 M20 10 L27 12.5')) +
        outline('M-4 11 C-4 19 4 19 4 11','#ff8d8c') + heart(7);
      break;
    case 4: // Frog
      face = outline('M-24 -4 C-28 -23 -8 -28 -3 -15 Q0 -16 3 -15 C8 -28 28 -23 24 -4 C33 13 17 22 0 22 C-17 22 -33 13 -24 -4Z','#94de88') +
        paint('M-23 9 C-16 2 16 2 23 9 C15 25 -15 25 -23 9Z','#e2f5b7') +
        pair(oval(13,-10.5,8.1,8.6,snow)) + eye(-12,-9,4) + eye(12,-9,4) +
        cheeks(19,3.6) + pair(oval(2.5,.4,1,1.4,ink)) +
        outline('M-10 6 Q0 9 10 6 Q7 15 0 15 Q-7 15 -10 6Z',ink) +
        paint('M-5.4 12 Q0 8.4 5.4 12 Q0 16.1 -5.4 12Z','#ff9394');
      break;
    default: // Panda
      face = pair(oval(16.5,-15,9.8,9.8,ink) + oval(16.5,-15,5.5,5.5,'#49677a')) +
        outline('M-23 -4 C-20 -14 -12 -20 0 -20 C12 -20 20 -14 23 -4 C31 13 17 23 0 23 C-17 23 -31 13 -23 -4Z',snow) +
        paint('M-22 9 Q-17 18 0 19 Q17 18 22 9 C18 26 -18 26 -22 9Z','#e0ecf1') +
        pair(paint('M5 -5 Q9 -12 15 -6 C22 2 15 10 10 7 Q2 3 5 -5Z',ink)) +
        oval(-11,-1.7,2.4,2.4,snow) + oval(9.2,-1.7,2.4,2.4,snow) +
        oval(-8,.8,.95,.95,snow) + oval(12.2,.8,.95,.95,snow) +
        cheeks(16.2,9.2) + heart(7.3);
  }
  return '<g fill="none" stroke="' + ink + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + face + '</g>';
}
