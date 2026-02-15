import React, { useState } from 'react'
import { NavLink,Outlet,Link  } from 'react-router-dom';
import Card1 from '../Smcomponents/Card1';
import bg from "../assets/images/bg.jpg";
import view1 from "../assets/images/photo-15.jpg";
import person1 from "../assets/images/ph54.jpg";
import person2 from "../assets/images/photo-2.jpg";
import person3 from "../assets/images/photo-4.jpg";
import person4 from "../assets/images/photo-4e.jpg";
import view2 from "../assets/images/photoj.jpg";
import cam1 from "../assets/images/photo-32.jpg";
import cam2 from "../assets/images/photo0d.jpg";
import mob from "../assets/images/ph7.jpg";
import dawod from "../assets/images/photo-11a.jpg";
import laith from "../assets/images/ph59.jpg";
import gamal from "../assets/images/ph4.jpg";
import data from "../../../task1/posts (1).json"
import Category from './Category/Category';
import Pages from "./Pages/Pages.jsx";

export default function Blog() {

const[currentCategory,setcurrentCategory]=useState("جميع المقالات")
 const  [display,setdisplay] =useState("grid")
const [search, setsearch] = useState("")

const {categories , posts}  = data

const [currentPage, setcurrentPage] = useState(1)

  const allCat= ["جميع المقالات",...categories.map((item)=> item.name)];


function handleCategory(value){
  setcurrentCategory(value)

  
}

function handlePage(value){
  setcurrentPage(value)

  
}


  const filteration = posts.filter((item) => {
    return currentCategory== item.category||currentCategory =="جميع المقالات"
  }).filter((item)=>{
    return item.title.includes(search)})
const pagesNum =Math.ceil(filteration.length/6)

const lastIndex=currentPage*6
const firstIndex= lastIndex-6
    const final=filteration.slice(firstIndex,lastIndex)
  return (
<>

























<div className="section11  ">
  <div className="container-fluid pt-5 ">






<div className="hello">

<h2>
   <i className="fa-solid fa-circle" ></i>   
   <i className="fa-solid fa-circle mx-2" ></i>
   مدونتنا</h2>

</div>





<div className="title ">
  <h1>    استكشف <span> مقالاتنا </span></h1>
<h2>اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث

</h2>
</div>














</div>



</div>

<div className="container-fluid bg  pb-4">




{/* ////////////////////////ul////////////// */}
  <div className="row">
    <div className="col-lg-12">


<div className="navbar d-flex justify-content-between position-sticky  border-bottom">
  <div className='me-3 d-flex mt-2'>


    

 <div className="navs d-flex justify-content-between">

  <div className="navs-right"><input value={search} onChange={(e)=>setsearch(e.target.value)} type="text" placeholder='ابحث في المقالات...        ' /></div>
</div> 

</div>
  </div>

  

  <div className="links ">

<ul className='   d-flex gap-4  mt-3'>
{/* 
  <li ><NavLink className='text-decoration-none taps ' to="all">جميع المقالات</NavLink></li>
  <li ><NavLink className='text-decoration-none  taps' to="light">إضاءة</NavLink></li>
  <li ><NavLink className='text-decoration-none  taps' to="port">بورتريه</NavLink></li>
  <li ><NavLink className='text-decoration-none  taps' to="views">مناظر طبيعية</NavLink></li>
  <li ><NavLink className='text-decoration-none  taps' to="techs">تقنيات</NavLink></li>
  <li ><NavLink className='text-decoration-none  taps ' to="equipments">معدات </NavLink></li> */}

{allCat.map((item)=> <Category currentCategory={currentCategory} handleCategory={handleCategory} key={item} item= {item}/>)}



</ul>
  </div>







{/* ////////////// */}

</div>




  </div>
 

{/* //////////////////////////////////// */}
  
{/* //////////////////////////////////display////////////////// */}
<div className="row">
  <div className="col-lg-12">
<div className="inner-display d-flex justify-content-between">
  <div className="dis-right">
    <h3 className=' text-white'>عرض {posts.length} مقالات</h3>
  </div>
  <div className="dis-left border-2 border-dark rounded-2  d-flex justify-content-start p-2">
    <div onClick={()=>setdisplay("list")} className={`icon-1  ${display==="list"?"bg-warning":""} `}><i className="fa-solid fa-list "></i></div>
    <div onClick={()=>setdisplay("grid")} className={`icon-1   ${display==="grid"?"bg-warning":""}`}><i className="fa-solid fa-table-cells-large"></i></div>


  </div> 




</div>
  </div>
</div>







<div className="row ">


{final.map((item=>
   <div className={display === "list"
    ? "col-lg-12  "
    : "col-lg-4 "} key={item.id}>
 
   <div className="innerr position-relative hov7 ">
      <div className="type">
      <span>{item.category}</span>
    </div>


    <Link  className=' text-decoration-none' to={`/blog/${item.id}`}>

    <div className="photo rounded-4 overflow-hidden ti5 ">


  
  <div >
  
<img  className={`w-100 ${display === "list" ? "h-50" : "h-25"}`}src={item.image} alt="cam1" />


<div className='d-flex flex-row ss pe-3 '><i className="fa-solid fa-clock mt-4 ms-2 text-dark"></i> <h3>8 دقائق للقراءة
   </h3>
   <h4 className='mt-4 ms-2 me-2'>  
{item.date}</h4>
</div>
<div className="ti5 pe-3"><h3 className='h'> {item.title}</h3></div>
</div>
  
  





<div className="content-photo  pt-3">


<div className="ti6">

<h3>{item.excerpt} </h3></div>
<hr />

<div>
  

<div className="ri-side d-flex mt-4 position-relative pb-4">

<div className='rounded-circle  border-dark person1 me-2 '><img className='w-100 rounded-circle' src={item.author.avatar} alt="person1" /></div>

<div className="user2   ">
  <h2> {item.author.name}
</h2>
  <h3>
{item.author.role}</h3>
 </div>
 


<div className="next mt-5  rounded-circle ">

<i className="fa-solid fa-angle-left"></i>
</div>


</div>







</div>





</div>




    </div>


</Link>



  </div>

 
    </div>
  
  
))}
  
  {/* <Outlet/> */}
</div>











<div className="row">


  <div className="navs-left justify-content-center d-flex">
{/* 

<ul className='list-unstyled  d-flex gap-1  mt-3 num-list me-5'>

  <li ><NavLink className='text-decoration-none  navslink  my-num' to="1"><i className="fa-solid fa-angle-right"></i> </NavLink></li>
  <li ><NavLink className='text-decoration-none  navslink my-num' to="1">1 </NavLink></li>
  <li ><NavLink className='text-decoration-none  navslink my-num' to="2">2</NavLink></li>
  <li ><NavLink className='text-decoration-none  navslink my-num' to="3">3</NavLink></li>
  <li ><NavLink className='text-decoration-none  navslink my-num' to="4">4 </NavLink></li>
  <li ><NavLink className='text-decoration-none  navslink my-num' to="5">5 </NavLink></li>
  <li ><NavLink className='text-decoration-none  navslink my-num' to="5"><i className="fa-solid fa-angle-left"></i> </NavLink></li>
</ul> */}


</div>

</div>













<div className='mt-4'>
  <Pages currentPage={currentPage} handlePage={handlePage} pagesNum={pagesNum}/>
</div>
</div>














</>  )
}
