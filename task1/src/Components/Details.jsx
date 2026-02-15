import React from 'react'
import { useParams } from 'react-router-dom'
import data from "../../../task1/posts (1).json"
import bg from "../assets/images/bg.jpg";
import { Link } from 'react-router-dom';
import cam1 from "../assets/images/photo-32.jpg";
import dawod from "../assets/images/photo-11a.jpg";
import cam2 from "../assets/images/photo0d.jpg";
import mob from "../assets/images/ph7.jpg";

import laith from "../assets/images/ph59.jpg";
import gamal from "../assets/images/ph4.jpg";
export default function Details() {
  const { posts } = data;
  const { id } = useParams();

  const mypost = posts.find((item) => item.id === Number(id));
  console.log(mypost);

  if (!mypost) {
    return <div className="container mt-5 text-white details">البوست غير موجود</div>;
  }

  return (
    <div className="container-fluid  bg-image text-white tempo"
      style={{
        backgroundImage: `url(${mypost.image})`,
        backgroundSize: '100% auto',
        backgroundPosition: 'center',
      }}>
      <div className="row mt-5 pe-2">
        
        <div className="col-lg-2">
          <div className="home-icon bg-dark mb-4 p-2">
            <i className="fa-solid fa-house"></i>
            <i className="fa-solid fa-angle-left"></i>
            <span>المدونة</span>
            <i className="fa-solid fa-angle-left"></i>
            <span>{mypost.category}</span>
          </div>





        </div>
      </div>

      <div className="row ">
        <div className="col-lg-12">
          <div className="box me-5 mt-5 w-50 d-flex bg-transparent">
            <h2 className='re-box'>{mypost.category}</h2>
            <div className='d-flex gap-2 mt-2'>
              <i className="fa-regular fa-calendar"></i>
              <span>{mypost.date}</span>
              <i className="fa-regular fa-clock"></i>
              <span>{mypost.readTime}</span>
            </div>
          </div>

          <div className="main-tit ">
            <h1>{mypost.title}</h1>
          </div>

          <div className="icon-img d-flex gap-2 mt-5">
            <div className='rounded-circle border-dark person1 me-2'>
              <img className='w-100 rounded-circle' src={mypost.author.avatar} alt={mypost.author.name} />
            </div>

            <div className="head">
              <h2>{mypost.author.name}</h2>
              <h3>{mypost.author.role}</h3>
            </div>
          </div>
        </div>
      </div>


      <div className="row last-det">
        <div className="col-lg-9">
          <div className="cs">
            <h3>"اكتشف تقنيات احترافية لتصوير بورتريهات تعبيرية تكشف عن شخصية الموضوع الحقيقية."

</h3>
          </div>


<div className="head1  my-5">
  <h3>تصوير المناظر الطبيعية هو رحلة إلى قلب الطبيعة. إنه فن يتطلب الصبر والتخطيط والعين الفنية لرؤية الجمال في كل مكان.

</h3>

</div>



<div className="cam d-flex mb-5">

<div className="ibox rounded-2 h-25"><i className="fa-solid fa-camera"></i></div>

<div className="cam-title re-size"><h3>المعدات الأساسية</h3>

<h4 className=''>حامل ثلاثي قوي ضروري للحصول على صور حادة. عدسة واسعة الزاوية (16-35mm) مثالية لالتقاط المشاهد الواسعة. فلاتر ND و Polarizer ستفتح لك آفاقاً إبداعية جديدة.

</h4></div>

</div>



<div className="cam d-flex mb-5">

<div className="ibox rounded-2 h-25"><i className="fa-solid fa-camera"></i></div>

<div className="cam-title"><h3> قاعدة الأثلاث</h3>

<h4>قسّم الإطار إلى تسعة أجزاء متساوية بخطين أفقيين وعموديين. ضع العناصر المهمة على هذه الخطوط أو تقاطعاتها للحصول على توازن بصري جذاب.


</h4></div>

</div>





<div className="cam d-flex mb-5">

<div className="ibox rounded-2 h-25"><i className="fa-solid fa-camera"></i></div>

<div className="cam-title"><h3> الإطار داخل الإطار
</h3>

<h4> قسّم الإطار إلى تسعة أجزاء متساوية بخطين أفقيين وعموديين. ضع العناصر المهمة على هذه الخطوط أو تقاطعاتها للحصول على توازن بصري جذاب.



</h4></div>

</div>






<div className="cam d-flex mb-5">

<div className="ibox rounded-2 h-25"><i className="fa-solid fa-camera"></i></div>

<div className="cam-title"><h3>المساحة السلبية
 </h3>

<h4> لا تخف من الفراغ. المساحة الفارغة حول الموضوع يمكن أن تكون قوية بنفس قوة الموضوع نفسه.


</h4></div>

</div>





<div className="cam d-flex mb-5">

<div className="ibox rounded-2 h-25"><i className="fa-solid fa-camera"></i></div>

<div className="cam-title"><h3>كسر القواعد
 </h3>

<h4>  اعرف القواعد جيداً، ثم اكسرها بوعي. أحياناً الصورة غير التقليدية هي الأقوى تأثيراً.

 

</h4></div>

</div>





<div className="cam d-flex mb-5">

<div className="ibox rounded-2 h-25"><i className="fa-solid fa-camera"></i></div>

<div className="cam-title"><h3>الخلاصة
 </h3>

<h4> التكوين مهارة تتطور مع الممارسة. صوّر كثيراً، ادرس أعمال المصورين العظماء، وطور عينك الفنية.



</h4></div>

</div>

        </div>

        <div className="col-lg-3 position-relative">


<div className="sidebar rounded-3 mt-5 position-stickey top-0  start-0 ">



  
<div className='d-flex   '>
  <div className="side-icon rounded-2 h-25"><i className="fa-solid fa-list"></i></div>
<h3 className='side1'>محتويات المقال
</h3>
</div>





<div className='d-flex mt-5'>
  <div className="side-icon rounded-2 h-25"><span>1</span></div>
<h3 className='side'> 
قاعدة الأثلاث
</h3>
</div>

<div className='d-flex mt-5'>
  <div className="side-icon rounded-2 h-25"><span>2</span></div>
<h3 className='side'> 
الخطوط التوجيهية
</h3>
</div>




<div className='d-flex mt-5'>
  <div className="side-icon rounded-2 h-25"><span>3</span></div>
<h3 className='side'> 
الإطار داخل الإطار
</h3>
</div>





<div className='d-flex mt-5'>
  <div className="side-icon rounded-2 h-25"><span>4</span></div>
<h3 className='side'> 
التماثل والأنماط
</h3>
</div>




<div className='d-flex mt-5'>
  <div className="side-icon rounded-2 h-25"><span>5</span></div>
<h3 className='side'> 
المساحة السلبية
</h3>
</div>







<div className='d-flex mt-5'>
  <div className="side-icon rounded-2 h-25"><span>6</span></div>
<h3 className='side'> 
كسر القواعد


</h3>
</div>

<div className='d-flex mt-5'>
  <div className="side-icon rounded-2 h-25"><span>7</span></div>
<h3 className='side'> 
الخلاصه

</h3>
</div>


</div>



<div className="row mt-3">
  <div className="col-lg-12">
   <div className="reading-time-card justify-content-between">
  <div className="publish-date">
    📅
    <span>10 يناير</span>
    <p>تاريخ النشر</p>
  </div>

  <div className="reading-time">
    ⏱️
    <span>10 دقائق</span>
    <p>وقت القراءة</p>
  </div>
</div>

  </div>
</div>






<div className="row mt-3">
  <div className="col-lg-3">



    <div className="newsletter-card">
  <div className="newsletter-content">
    <span className="newsletter-icon"><i className="fa-solid fa-envelope"></i></span>
    <h3>لا تفوت جديدنا</h3>
    <p>اشترك للحصول على أحدث المقالات</p>
  </div>
  <button className="newsletter-btn">تصفح المزيد</button>
</div>
  </div>
</div>
</div>











        <div className="col-lg-12">
            <div className="cs2">
           
          
          
<div className='d-flex   '>
  <div className="side-icon2 rounded-2"><i className="fa-solid fa-list"></i></div>
<h3 className='side1'>الوسوم
</h3>
</div>


<div className='d-flex gap-2'>



  <div className="home-icon2 bg-dark mb-4 p-2  d-flex gap-1">
       
         
            <span>#التكوين</span>


            </div>
           



           <div className="home-icon2 bg-dark mb-4 p-2  d-flex gap-1">
       
         
            <span>#فن</span>


            </div>
           



           <div className="home-icon2 bg-dark mb-4 p-2  d-flex gap-1">
       
         
            <span># التصوير</span>


            </div>
           
</div>
           

         
         
         
         
         
          </div>
          




          

          </div>

<div className="row my-3">





  <div className="col-lg-9">







    <div className="d-flex justify-content-between bg p-3 rounded-3">




  <div className="share-title w-50">
    <i className="fa-solid fa-share-nodes p-3 ps-4"></i>
        <span>شارك المقال</span>

</div>





  <div className="share-icons">
    <Link href="#" target="_blank" className="share-icon">
      <i className="fa-solid fa-link"></i>
    </Link>

    <Link to="#" target="_blank" className="share-icon">
      <i className="fa-brands fa-whatsapp"></i>
    </Link>

    <Link to="#" target="_blank" className="share-icon">
      <i className="fa-brands fa-linkedin-in"></i>
    </Link>

    <Link to="#" target="_blank" className="share-icon">
      <i className="fa-brands fa-x-twitter"></i>
    </Link>
  </div>


</div>
  
  
  
  
  
  
  
  
  
  










  
  
  
  
  
  
  
  
  
  </div>












</div>
          


<div className="row my-4">
  <div className="col-lg-9">







    <div class="author-card rounded-3">
  <div class="author-info ">
    <div className="img d-flex">

<img className='re-img' src={mypost.author.avatar} alt="" />
<div className='mt-4 font'>  <span class="author-label">كاتب المقال</span>
    <h3 class="author-name">إبراهيم حسن</h3>
    <p class="author-title">مصور طبيعة</p>
    <p class="author-desc">
      مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.
    </p></div>
  </div>
  
    
  </div>

  </div>
  </div>
</div>




<hr />



<div>





  
<div className="title2 d-flex justify-content-between me-5 ">
  <div className="pa1 "><h2> مقالات قد تعجبك</h2>
  <h3>   استكشف المزيد من المحتوى المميز

 </h3>
  </div>


  <div className=" ms-4 mt-5">
  <Link className='li' to="">  عرض جميع المقالات  <i className="fa-solid fa-arrow-left-long"></i></Link>
  </div>
</div>




  </div>
</div>



<div className="row bgc">
  <div className="col-lg-4">
    <div className="photo rounded-4 overflow-hidden  ">
<div className="img-photo ">
<img className='w-100' src={cam1} alt="cam1" />
</div>
<div className="content-photo  pt-3">

<div className='d-flex flex-row ss'><i className="fa-solid fa-clock"></i> <h3>7 دقائق للقراءة
   </h3>
   <h4>  .  ٨ يناير ٢٠٢٦
</h4>
</div>
<div className="ti5"><h3>أساسيات إعدادات الكاميرا: مثلث  <br />التعريض الضوئي
</h3></div>

<hr />

<div>
  

<div className="ri-side d-flex mt-4 position-relative pb-4">

<div className='rounded-circle  border-dark person1 me-2 '><img className='w-100 rounded-circle' src={dawod} alt="person1" /></div>

<div className="user2   ">
  <h2> داوود خالد </h2>
 </div>
 


<div className="next mt-5  rounded-circle ">

<i className="fa-solid fa-angle-left"></i>
</div>


</div>







</div>





</div>




    </div>
  </div>




   <div className="col-lg-4">
    <div className="photo rounded-4 overflow-hidden ">
<div className="img-photo ">
<img className='w-100' src={cam2} alt="cam1" />
</div>
<div className="content-photo  pt-3">

<div className='d-flex flex-row ss'><i className="fa-solid fa-clock"></i> <h3>9 دقائق للقراءة
   </h3>
   <h4>  ٥ يناير ٢٠٢٦
</h4>
</div>
<div className="ti5"><h3>قواعد التكوين الفوتوغرافي: كيف <br /> تجعل صورك أكثر جاذبية
</h3></div>

<hr />

<div>
  

<div className="ri-side d-flex mt-4 position-relative pb-4">

<div className='rounded-circle  border-dark person1 me-2 '><img className='w-100 rounded-circle' src={laith} alt="person1" /></div>

<div className="user2   ">
  <h2>  ليث محمود </h2>
 </div>
 


<div className="next mt-5  rounded-circle ">

<i className="fa-solid fa-angle-left"></i>
</div>


</div>







</div>





</div>




    </div>
  </div>







   <div className="col-lg-4">
    <div className="photo rounded-4 overflow-hidden ">
<div className="img-photo ">
<img className='w-100' src={mob} alt="cam1" />
</div>
<div className="content-photo  pt-3">

<div className='d-flex flex-row ss'><i className="fa-solid fa-clock"></i> <h3>8 دقائق للقراءة
   </h3>
   <h4>  .  ٣ يناير ٢٠٢٦ 
</h4>
</div>
<div className="ti5"><h3>:  تصوير الهاتف المحمول: كيف <br /> تلتقط صوراً احترافية بهاتفك
</h3></div>

<hr />

<div>
  

<div className="ri-side d-flex mt-4 position-relative pb-4">

<div className='rounded-circle  border-dark person1 me-2 '><img className='w-100 rounded-circle' src={gamal} alt="person1" /></div>

<div className="user2   ">
  <h2>جمال مجمد</h2>

 </div>
 


<div className="next mt-5  rounded-circle ">

<i className="fa-solid fa-angle-left"></i>
</div>


</div>







</div>





</div>




    </div>
  </div>








  




        </div>
      </div>
  );
}
