import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';

import Navbar from './Components/Navbar';
import LandingPage from './Components/LandingPage';
import Onboarding from './Components/Onboarding';
import DashboardPage from './Components/DashboardPage';
import MoodTrackerPage from './Components/MoodTrackerPage';
import JournalPage from './Components/JournalPage';
import AIChatPage from './Components/AIChatPage';
import AssessmentPage from './Components/AssessmentPage';
import ResourcesPage from './Components/ResourcesPage';
import Settings from './Components/Settings';
import AuthPage from './Components/AuthPage';


import { auth } from "./firebase";
import { onAuthStateChanged } from "firebase/auth";



function App(){

const navigate = useNavigate();


const [openSettings,setOpenSettings]=useState(false);


const [isLoggedIn,setIsLoggedIn]=useState(false);


const [showAuth,setShowAuth]=useState(false);



useEffect(()=>{


const unsubscribe = onAuthStateChanged(auth,(user)=>{


if(user){

setIsLoggedIn(true);

}

else{

setIsLoggedIn(false);

}


});


return ()=>unsubscribe();


},[]);






const protectedNavigation=(path)=>{


if(isLoggedIn){

navigate(path);

}

else{


setShowAuth(true);


}


};







return(

<div className="bg-gray-50 dark:bg-gray-900 min-h-screen text-gray-800 dark:text-gray-100">





<Navbar

isLoggedIn={isLoggedIn}

onSettingsOpen={()=>setOpenSettings(true)}

protectedNavigation={protectedNavigation}


/>







<Routes>


<Route

path="/"

element={

<LandingPage

protectedNavigation={protectedNavigation}

/>

}

/>





<Route

path="/onboarding"

element={

isLoggedIn ?

<Onboarding/>

:

<LandingPage protectedNavigation={protectedNavigation}/>

}

/>






<Route

path="/dashboard"

element={

isLoggedIn ?

<DashboardPage/>

:

<LandingPage protectedNavigation={protectedNavigation}/>

}

/>







<Route

path="/mood"

element={

isLoggedIn ?

<MoodTrackerPage/>

:

<LandingPage protectedNavigation={protectedNavigation}/>

}

/>






<Route

path="/journal"

element={

isLoggedIn ?

<JournalPage/>

:

<LandingPage protectedNavigation={protectedNavigation}/>

}

/>







<Route

path="/chat"

element={

isLoggedIn ?

<AIChatPage/>

:

<LandingPage protectedNavigation={protectedNavigation}/>

}

/>







<Route

path="/assessments"

element={

isLoggedIn ?

<AssessmentPage/>

:

<LandingPage protectedNavigation={protectedNavigation}/>

}

/>







<Route

path="/resources"

element={

isLoggedIn ?

<ResourcesPage/>

:

<LandingPage protectedNavigation={protectedNavigation}/>

}

/>





</Routes>







{
showAuth &&

<AuthPage

setIsLoggedIn={setIsLoggedIn}

onClose={()=>setShowAuth(false)}

/>

}







<Settings

isOpen={openSettings}

onClose={()=>setOpenSettings(false)}

/>



</div>


);


}


export default App;