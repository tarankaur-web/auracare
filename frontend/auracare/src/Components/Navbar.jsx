import { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import LogoImage from '../assets/aura-logo.png';

import { auth } from "../firebase";
import { signOut } from "firebase/auth";


function Navbar({ 
  onSettingsOpen, 
  isLoggedIn, 
  protectedNavigation
}) {


  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef(null);


  const navigate = useNavigate();



  // Close profile dropdown when clicking outside
  useEffect(() => {

    const handleClickOutside = (event) => {

      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {

        setProfileOpen(false);

      }

    };


    document.addEventListener(
      "mousedown",
      handleClickOutside
    );


    return () => {

      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );

    };


  }, []);





  const handleLinkClick = () => {

    setIsMenuOpen(false);

  };






  const handleProtectedClick = (path)=>{

    handleLinkClick();

    if(protectedNavigation){

      protectedNavigation(path);

    }
    else{

      navigate(path);

    }

  };






  const handleLogout = async()=>{

    try{

      await signOut(auth);

      setProfileOpen(false);

      navigate("/");

    }
    catch(error){

      console.error(error);

    }

  };






  return (

    <>


      <nav className="navbar" id="navbar">


        <div className="container">


          <div className="nav-content">



            <div className="logo">


              <img

                src={LogoImage}

                alt="Auracare Logo"

                className="logo-img"

              />


              <span className="logo-text">

                Auracare

              </span>


            </div>









            <div 

              className={
                isMenuOpen 
                ? 'nav-links active' 
                : 'nav-links'
              }

              id="nav-links"

            >





              <NavLink

                to="/"

                className="nav-link"

                onClick={handleLinkClick}

              >

                Home

              </NavLink>








              <button

                className="nav-link bg-transparent border-none"

                onClick={()=>handleProtectedClick("/dashboard")}

              >

                Dashboard

              </button>








              <button

                className="nav-link bg-transparent border-none"

                onClick={()=>handleProtectedClick("/mood")}

              >

                Mood Tracker

              </button>








              <button

                className="nav-link bg-transparent border-none"

                onClick={()=>handleProtectedClick("/journal")}

              >

                Journal

              </button>








              <button

                className="nav-link bg-transparent border-none"

                onClick={()=>handleProtectedClick("/chat")}

              >

                AI Chat

              </button>








              <button

                className="nav-link bg-transparent border-none"

                onClick={()=>handleProtectedClick("/assessments")}

              >

                Assessments

              </button>








              <button

                className="nav-link bg-transparent border-none"

                onClick={()=>handleProtectedClick("/resources")}

              >

                Resources

              </button>









              {/* Settings Button */}


              <button

                className="btn btn--primary btn--sm btn-white-text"

                id="settings-btn"

                onClick={()=>{

                  handleLinkClick();

                  onSettingsOpen();

                }}

              >

                Settings

              </button>









              {/* Profile Icon */}


              {

                isLoggedIn &&


                <div 

                  className="relative"

                  ref={profileRef}

                >



                  <button

                    className="ml-3 w-10 h-10 rounded-full bg-teal-500 text-white font-bold flex items-center justify-center"

                    onClick={()=>setProfileOpen(!profileOpen)}

                  >

                    👤

                  </button>









                  {

                    profileOpen &&


                    <div 

                      className="absolute right-0 mt-3 w-56 bg-white rounded-xl shadow-lg border p-3 z-[9999]"

                    >





                      <button

                        className="block w-full text-left px-3 py-2 rounded hover:bg-gray-100 text-gray-700"

                        onClick={()=>{

                          navigate("/assessments");

                          setProfileOpen(false);

                        }}

                      >

                        My Assessments

                      </button>









                      <button

                        className="block w-full text-left px-3 py-2 rounded hover:bg-gray-100 text-gray-700"

                        onClick={()=>{

                          navigate("/journal");

                          setProfileOpen(false);

                        }}

                      >

                        My Journal Entries

                      </button>









                      <button

                        className="block w-full text-left px-3 py-2 rounded hover:bg-gray-100 text-gray-700"

                        onClick={()=>{

                          navigate("/mood");

                          setProfileOpen(false);

                        }}

                      >

                        Mood History

                      </button>









                      <button

                        className="block w-full text-left px-3 py-2 rounded hover:bg-gray-100 text-red-600"

                        onClick={handleLogout}

                      >

                        Logout

                      </button>





                    </div>


                  }



                </div>


              }








            </div>









            {/* Mobile Menu Button */}


            <button

              className={
                isMenuOpen 
                ? 'mobile-menu-toggle active' 
                : 'mobile-menu-toggle'
              }

              id="mobile-menu"

              onClick={()=>setIsMenuOpen(!isMenuOpen)}

            >

              <span></span>

              <span></span>

              <span></span>


            </button>





          </div>


        </div>


      </nav>









      <style>{`

        .navbar {

          position: sticky;

          top:0;

          z-index:999;

          background:#ffffff;

          border-bottom:none;

          box-shadow:none;

        }



        .btn-white-text {

          color:#ffffff !important;

        }



        .logo {

          display:flex;

          align-items:center;

          gap:8px;

        }



        .logo-img {

          height:32px;

          width:32px;

          object-fit:cover;

          border-radius:50%;

        }



        .logo-text {

          font-weight:bold;

          font-size:1.2rem;

          color:inherit;

        }


      `}</style>



    </>

  );

}



export default Navbar;