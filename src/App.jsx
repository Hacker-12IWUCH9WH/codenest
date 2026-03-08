import Service from './assets/components/Service';
import Footer from './assets/components/Footer';
import Navbar from './assets/components/Navbar';
import myImg1 from './assets/img/banner1.avif';
import myImg2 from './assets/img/banner2.avif';
import myImg3 from './assets/img/banner3.jpg';
import myImg4 from './assets/img/banner4.jpg';
import myImg5 from './assets/img/banner5.jpg';
import myImg6 from './assets/img/bg_body.jpg';

const App = () => {

    window.addEventListener("scroll", () => {

      const navbar = document.querySelector(".navbar");
      navbar.classList.toggle("scrolled", window.scrollY > 0);
    });
  

  return (
    <>
      <Navbar/>

      <section id='service' className='container'>

        <Service img={myImg1} title="ওয়েব ডেভেলপার" description="হয়ে ওঠুন একজন সফল ওয়েব ডেভেলপার । এই কোর্স এর সকল বিষয় সম্পর্কে বিস্তারিত জানুন" price="মূল্য : ৮০০০টাকা" button="কোর্স কিনুন"></Service>
        <Service img={myImg2} title="অ্যাপ ডেভেলপার" description="হয়ে ওঠুন একজন সফল অ্যাপ ডেভেলপার । এই কোর্স এর সকল বিষয় সম্পর্কে বিস্তারিত জানুন" price="মূল্য : ৪০০০টাকা" button="কোর্স কিনুন"></Service>
        <Service img={myImg3} title="এক্সপার্ট ডেভেলপার" description="হয়ে ওঠুন একজন সফল এক্সপার্ট ডেভেলপার । এই কোর্স এর সকল বিষয় সম্পর্কে বিস্তারিত জানুন" price="মূল্য : ৩০০০টাকা" button="কোর্স কিনুন"></Service>
        <Service img={myImg4} title="ভিডিও ডেভেলপার" description="হয়ে ওঠুন একজন সফল ভিডিও ডেভেলপার । এই কোর্স এর সকল বিষয় সম্পর্কে বিস্তারিত জানুন" price="মূল্য : ৬০০০টাকা" button="কোর্স কিনুন"></Service>
        <Service img={myImg5} title="গ্রাফিক ডেভেলপার" description="হয়ে ওঠুন একজন সফল গ্রাফিক ডেভেলপার । এই কোর্স এর সকল বিষয় সম্পর্কে বিস্তারিত জানুন" price="মূল্য : ৭০০০টাকা" button="কোর্স কিনুন"></Service>
        <Service img={myImg6} title="সফটওয়ার ডেভেলপার" description="হয়ে ওঠুন একজন সফল সফটওয়ার ডেভেলপার । এই কোর্স এর সকল বিষয় সম্পর্কে বিস্তারিত জানুন" price="মূল্য : ১০০০০টাকা" button="কোর্স কিনুন"></Service>

      </section>

      <Footer />
    </>
  );
};

export default App;


