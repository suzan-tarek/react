import React from 'react'
import { Link } from 'react-router-dom';
import Home from './Home';
import Blog from './Blog';

export default function Footer() {
  return (
<>

<div className="container-fluid foo">
  <div className="row">

<div className="col-lg-3">
<div className='d-flex log'>
    <div className="icon-box3">ع</div>

<h3>عدسة</h3>
</div> 


<h4 className='para'>مدونة متخصصة في فن التصوير  <br />الفوتوغرافي، نشارك معكم أسرار المحترفين <br /> ونصائح عملية لتطوير مهاراتكم.</h4>

<div className="icons d-flex gap-3 mt-4">
  <div className="icon-box4"><i className="fa-brands fa-linkedin"></i></div>
  <div className="icon-box4"><i className="fa-brands fa-github"></i></div>
  <div className="icon-box4"><i className="fa-brands fa-threads"></i></div>
  <div className="icon-box4"><i className="fa-brands fa-youtube"></i></div>
</div>
</div>


<div className="col-lg-3">
<h2 className='lo'>استكشف</h2>
<div className=" d-flex flex-column mt-4">
  <Link className='text-decoration-none lins mb-2' to={Home}>الرئيسية
</Link>
<Link className='text-decoration-none lins mb-2' to={Blog}>المدونة</Link>
<Link className='text-decoration-none lins' to={Home}>من نحن</Link>

</div>
</div>



<div className="col-lg-3">
<h2 className='lo'>التصنيفات</h2>
<div className="lins d-flex flex-column mt-4">
  <Link className='text-decoration-none mb-2' to={Home}>إضاءة

</Link>
<Link className='text-decoration-none lins mb-2' to={Blog}>بورتريه</Link>
<Link className='text-decoration-none lins mb-2' to={Home}>مناظر طبيعية</Link>
<Link className='text-decoration-none lins' to={Home}>التقنيات </Link>

</div>
</div>





<div className="col-lg-3">
<h2 className='lo'>ابقى على اطلاع</h2>
<div className="lins d-flex flex-column  ">
 <h2>اشترك للحصول على أحدث المقالات  <br />والتحديثات.

</h2>
<input type="email"  className='mt-3' />
<button className='btn1 border-0 pt-2 mb-2'>اشترك
</button>
</div>
</div>





<hr />
<div className="last d-flex justify-content-between mb-4">
<div className="last-ri ">
  <h4>© 2026 عدسة. صنع بكل <i className="fa-solid fa-heart"></i> جميع الحقوق محفوظة</h4>
</div>
<div className=" ms-3 ">
  <Link className='ms-3 text-decoration-none last-le'>سياسة الخصوصية</Link>
  <Link className='text-decoration-none last-le'> شروط الخدمة</Link>
</div>

</div>
  </div>
  </div>  



</>  )
}
