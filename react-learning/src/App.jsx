import React from "react";
import ComponentDemo1 from "./components/ComponentDemo1";
import ComponentDemo2 from "./components/ComponentDemo2";
import ComponentDemo3 from "./components/ComponentDemo3";
import MapDemo1 from "./components/map/MapDemo1";
import MapDemo2 from "./components/map/MapDemo2";
import MapDemo3 from "./components/map/MapDemo3";
import MapDemo4 from "./components/map/MapDemo4";
import MapDemo5 from "./components/map/MapDemo5";
import MapDemo6 from "./components/map/MapDemo6";
import CrDemo1 from "./components/Conditional Rendering/CrDemo1";
import CrDemo2 from "./components/Conditional Rendering/CrDemo2";
import CrDemo3 from "./components/Conditional Rendering/CrDemo3";
import DemoNavbar from "./components/Conditional Rendering/DemoNavbar";
import NotificationCR from "./components/Conditional Rendering/NotificationCR";
import { Route, Routes } from "react-router-dom";
import RoutingDemo1 from "./components/Routing/RoutingDemo1";
import Navbar from "./components/Navbar";
import Home from "./components/Routing/Home";
import Contact from "./components/Routing/Contact";
import StudentPage from "./components/Routing/StudentPage";
import DyanamicRouting from "./components/Routing/DyanamicRouting";
import MoviePage from "./components/Routing/MoviePage";

import PropsDemo1 from "./components/props/PropsDemo1";
import PropsDemo2 from "./components/props/PropsDemo2";
import PropsDemo3 from "./components/props/PropsDemo3";
import PropsDemo4 from "./components/props/PropsDemo4";
import PropsDemo5 from "./components/props/PropsDemo5";
import PropsDemo6 from "./components/props/PropsDemo6";
import PropsDemo7 from "./components/props/PropsDemo7";
import PropsDemo8 from "./components/props/PropsDemo8";
import PropsDemo9 from "./components/props/PropsDemo9";
import PropsDemo10Parent from "./components/props/PropsDemo10Parent";
import PropsDemo11 from "./components/props/PropsDemo11";
import DashboardLayout from "./components/Routing/DashboardLayout";
import Students from "./components/Routing/Students";
import Courses from "./components/Routing/Courses";
import StudentDetails from "./components/Routing/StudentDetails";
import UseStateDemo1 from "./components/UseState/UseStateDemo1";
import UseStateDemo2 from "./components/UseState/UseStateDemo2";
import UseStateDemo3 from "./components/UseState/UseStateDemo3";
import UseStateDemo4 from "./components/UseState/UseStateDemo4";
import ErrorPage from "./components/ErrorPage";
import UseStateDemo5 from "./components/UseState/UseStateDemo5";
import UseStateDemo6 from "./components/UseState/UseStateDemo6";
import UseStateDemo7 from "./components/UseState/UseStateDemo7";
import UseStateDemo8 from "./components/UseState/UseStateDemo8";
import UseStateDemo9 from "./components/UseState/UseStateDemo9";
import UseStateDemo10 from "./components/UseState/UseStateDemo10";
import UseStateDemo11 from "./components/UseState/UseStateDemo11";
import UseStateDemo12 from "./components/UseState/UseStateDemo12";
import UseStateDemo13 from "./components/UseState/UseStateDemo13";
import EventDemo1 from "./components/Events and handling/EventDemo1";
import EventDemo2 from "./components/Events and handling/EventDemo2";
import EventDemo3 from "./components/Events and handling/EventDemo3";
import EventDemo4 from "./components/Events and handling/EventDemo4";
import EventDemo5 from "./components/Events and handling/EventDemo5";
import FormDemo1 from "./components/Forms/FormDemo1";

const App = () => {
  let name = "Jinendra";

  let data = [
    {
      id: 101,
      name: "Jinendra",
      age: 22,
    },
    {
      id: 102,
      name: "Bansari",
      age: 22,
    },
    {
      id: 102,
      name: "Dhruv",
      age: 26,
    },
  ];

  function alertMessage() {
    alert("HELLO THIS IS ALERT MESSAGE");
  }

  return (
    <div>
      <Navbar />
      {/* <h1>App Component called....</h1> */}
      {/* <ComponentDemo1></ComponentDemo1> */}
      {/* <ComponentDemo1 /> */}

      {/* <ComponentDemo2></ComponentDemo2> */}
      {/* <ComponentDemo3/> */}

      {/* <MapDemo1/> */}
      {/* <MapDemo2/> */}
      {/* <MapDemo3/> */}
      {/* <MapDemo4/> */}
      {/* <MapDemo5/> */}
      {/* <MapDemo6/> */}

      {/* <CrDemo1/> */}
      {/* <DemoNavbar/>
    <CrDemo2/>
    <CrDemo3/> */}

      {/* <NotificationCR/> */}

      {/* <Navbar/> */}

      {/* <PropsDemo1 name="Harsh"/> */}
      {/* <PropsDemo2 name="Dhruv" age={26} city="Modasa" /> */}
      {/* <PropsDemo3 id={101} name="Bansari" /> */}

      {/* <PropsDemo4 id={101} name={name} age={26} />
      <PropsDemo4 id={101} name="Dhruv" age={26} />
      <PropsDemo4 id={101} name="Dhruv" age={26} /> */}
      {/* {
        data.map((d)=>{
          return <PropsDemo4 id={d.id} name={d.name.toUpperCase()} age={d.age}/>
        })
      } */}

      {/* <PropsDemo5 data={data[0]} /> */}
      {/* <PropsDemo6 num={[10,20,30,40,50,60]}/> */}

      {/* <PropsDemo7/>
      <PropsDemo7 name="Harsh"/>
      <PropsDemo7 name="Harsh" age = {22}/>
      <PropsDemo7 name="Harsh" age = {22} address ="Khambhat"/> */}

      {/* <PropsDemo8  functionPassed = {alertMessage}/> */}

      {/* <PropsDemo9 name="Harsh"/> */}

      {/* <PropsDemo10Parent /> */}

      {/* <PropsDemo11>
        <h1>This is heading 1</h1>
        <h2>This is heading 2</h2>
      </PropsDemo11> */}

      {/* <PropsDemo11>lkjhsdfvkbdfvhjbdhj</PropsDemo11> */}
      {/* <PropsDemo11>
        <PropsDemo1></PropsDemo1>
      </PropsDemo11> */}

      <Routes>
        {/* USESTATE ROUTES */}
        <Route path="/state1" element={<UseStateDemo1 />} />
        <Route path="/state2" element={<UseStateDemo2 />} />
        <Route path="/state3" element={<UseStateDemo3 />} />
        <Route path="/state4" element={<UseStateDemo4 />} />
        <Route path="/state5" element={<UseStateDemo5 />} />
        <Route path="/state6" element={<UseStateDemo6 />} />
        <Route path="/state7" element={<UseStateDemo7 />} />
        <Route path="/state8" element={<UseStateDemo8 />} />
        <Route path="/state9" element={<UseStateDemo9 />} />
        <Route path="/state10" element={<UseStateDemo10 />} />
        <Route path="/state11" element={<UseStateDemo11 />} />
        <Route path="/state12" element={<UseStateDemo12 />} />
        <Route path="/state13" element={<UseStateDemo13 />} />

        <Route path='/event1' element={<EventDemo1/>}/>
        <Route path='/event2' element={<EventDemo2/>}/>
        <Route path='/event3' element={<EventDemo3/>}/>
        <Route path='/event4' element={<EventDemo4/>}/>
        <Route path='/event5' element={<EventDemo5/>}/>

        <Route path="/form1" element={<FormDemo1/>}/>

        {/* ROUTING DEMOS */}
        <Route path="/routingDemo1" element={<RoutingDemo1 />} />
        <Route path="/home" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/dynamic" element={<DyanamicRouting />} />
        <Route path="/student/:id" element={<StudentPage />} />
        <Route path="/movie/:id" element={<MoviePage />} />

        {/* NESTED ROUTING */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Home />} />

          <Route path="students" element={<Students />}>
            <Route path="details/:id" element={<StudentDetails />} />
          </Route>

          <Route path="courses" element={<Courses />} />
        </Route>

        {/* 404 ERROR ROUTE - ALWAYS LAST */}
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </div>
  );
};


export default App;
