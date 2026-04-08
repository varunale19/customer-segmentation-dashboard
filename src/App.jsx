import React from 'react';
import Section1 from './components/section1/section1';
import Section2 from './components/section2/sections2';
function App()
{
  const users=[
    {
      img:'https://images.rawpixel.com/image_social_square/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDI0LTA4L3Jhd3BpeGVsX29mZmljZV8zNV9iZWF1dGlmdWxfc21pbGluZ195b3VuZ19pbmRpYW5fYnVzaW5lc3Nfd29tYV8yYWM3MjMyNS1jZmU3LTQ5ODgtODBkNi03YjViZTg3ODYzNjNfMS5qcGc.jpg',
      intro:'',
      color:'blue',
      tag:'Satisifed',
    },
     {
      img:'https://img.freepik.com/premium-photo/portrait-indian-businesswoman-white-background-holding-laptop_665346-22333.jpg?w=2000',
      intro:'',
      color:'gray',
      tag:'Underserved',
    },
     {
      img:'https://as2.ftcdn.net/v2/jpg/05/73/43/47/1000_F_573434786_u5oTtQo07UomjUEkpx8OP57jwDW8nZDL.jpg',
      intro:'',
      color:'pink',
      tag:'Underbanked',
    }
  ]
  return(
    <div>
      <Section1 users={users}/>
      <Section2/>
    </div>
  )
}
export default App;