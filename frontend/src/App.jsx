import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import GolfCourses from './pages/GolfCourses';
import CourseDetail from './pages/CourseDetail';
import Restaurants from './pages/Restaurants';
import RestaurantDetail from './pages/RestaurantDetail';
import MyPage from './pages/MyPage';
import Search from './pages/Search';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Routes with Layout (Bottom Nav) */}
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="golf-courses" element={<GolfCourses />} />
          <Route path="courses/:id" element={<CourseDetail />} />
          <Route path="restaurants" element={<Restaurants />} />
          <Route path="restaurants/:id" element={<RestaurantDetail />} />
          <Route path="my-page" element={<MyPage />} />
          <Route path="search" element={<Search />} />
        </Route>

        {/* Routes without Layout */}
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
