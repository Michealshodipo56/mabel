export type Service={id:string;name:string;label:string;intro:string;description:string;image:string;details:string[]};
export const services:Service[]=[
{id:"makeup",name:"Makeup Artistry",label:"THE PERFECT CANVAS",intro:"A beautiful expression of you.",description:"Professional makeup for everyday looks, special occasions, and bridal celebrations.",image:"/editorial/svc-makeup.webp",details:["Everyday makeup","Glam makeup","Event makeup","Bridal makeup"]},
{id:"hair",name:"Hair Studio",label:"THE ART OF HAIR",intro:"Where every strand tells a story.",description:"Hairstyling, braids, and hair installations tailored to your look and occasion; confirm specific options with the studio.",image:"/editorial/svc-hair.webp",details:["Hairstyling","Hair installation","Ask about braiding"]},
{id:"nails",name:"Nail Atelier",label:"THE FINISHING TOUCH",intro:"The smallest details, beautifully done.",description:"Manicures, nail styling and carefully applied finishes for polished hands.",image:"/editorial/svc-nails.webp",details:["Manicure","Nail styling"]},
{id:"pedicure",name:"Pedicure Lounge",label:"A MOMENT FOR YOU",intro:"Take a moment. Leave renewed.",description:"Foot-care and professional pedicure treatments with attention to detail.",image:"/editorial/svc-pedicure.webp",details:["Pedicure","Foot care"]},
{id:"lashes",name:"Lash Studio",label:"FRAME YOUR EYES",intro:"The beauty is in the details.",description:"Eyelash application and lash styling to complement your look; confirm available lash techniques with the studio.",image:"/editorial/svc-lashes.webp",details:["Lash application","Lash styling"]}
];
/** Editorial visual references, not client results or services performed by OJUEWA. */
export const gallery=[
{id:"01",title:"Bridal Makeup in Progress",category:"makeup",image:"/work/01.webp"},
{id:"02",title:"The Hair Studio",category:"hair",image:"/work/02.webp"},
{id:"03",title:"The Manicure Finish",category:"nails",image:"/work/03.webp"},
{id:"04",title:"Lash Artistry",category:"lashes",image:"/work/04.webp"},
{id:"05",title:"Precision Pedicure",category:"pedicure",image:"/work/05.webp"},
{id:"06",title:"Bridal Eye Detail",category:"makeup",image:"/work/06.webp"},
{id:"07",title:"Extensions and Styling",category:"hair",image:"/work/07.webp"},
{id:"08",title:"Polish in Progress",category:"nails",image:"/work/08.webp"},
{id:"09",title:"Foot Care Details",category:"pedicure",image:"/work/09.webp"},
{id:"10",title:"Lash Extension Session",category:"lashes",image:"/work/10.webp"}
];
