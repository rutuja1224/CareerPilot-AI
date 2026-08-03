import Navbar from "../components/layout/Navbar";
import Hero from "../components/home/Hero";
import TrustedCompanies from "../components/home/TrustedCompanies";
import Features from "../components/home/Features";
import HowItWorks from "../components/home/HowItWorks";
import Statistics from "../components/home/Statistics";
import CTA from "../components/home/CTA";
import Footer from "../components/layout/Footer";
import {useEffect} from "react";
import api from "../services/api";

function Home() {
  useEffect(()=>{
  async function fetchUser(){
    try{
      const response =await api.get("/auth/me");

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.data)
      );
    }
    catch(error){
      console.log(error.response?.data);

      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
  }
  if(localStorage.getItem("token")){
    fetchUser();
  }
},[]);

  return (
    <>
      <Navbar />
      <Hero />
      <TrustedCompanies />
      <Features />
      <HowItWorks />
      <Statistics />
      <CTA />
      <Footer />
    </>
  );
}

export default Home;