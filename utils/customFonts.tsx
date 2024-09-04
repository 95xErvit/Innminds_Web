import localFont from 'next/font/local'

const myFont = localFont({ 
    src: [{ path: '../public/fonts/Impact.ttf'}],
    variable:'--font-impact',
   });
  
  const subtitleFont = localFont({ 
    src:[{ path: '../public/fonts/AvenirNextLight.ttf'}],
    variable: '--font-avenirLight',
  });
  
  const subtitleFont2 = localFont({ 
    src:[{ path: '../public/fonts/AvenirNextBold.ttf'}], 
    variable: '--font-avenirBold',
  });

  export { myFont, subtitleFont, subtitleFont2 }