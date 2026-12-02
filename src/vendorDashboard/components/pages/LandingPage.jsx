import { useState } from "react";
import NavBar from "../NavBar";
import SideBar from "../SideBar";
import Login from "../forms/Login";
import { Register } from "../forms/Register";
import Addfirm from "../forms/Addfirm";
import AddProduct from "../forms/AddProduct";
import Welcome from "../Welcome";
import AllProducts from "../AllProduct";
import UserProfile from "../UserProfile";
import RestaurantDetails from "../RestaurantDetails";


function LandingPage() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showFirm, setShowFirm] = useState(false);
  const [showProduct, setShowProduct] = useState(false);
  const [showWelcome, setShowWelcome] = useState(
    () => Boolean(localStorage.getItem("loginToken"))
  );
  const [showAllProduct, setShowAllProduct] = useState(false);
  const [showUsers, setShowUsers] = useState(false);
  const [showRestaurant, setShowRestaurant] = useState(false);
  const [showLogOut, setShowLogOut] = useState(
    () => Boolean(localStorage.getItem("loginToken"))
  );
  const [showFirmTitle, setShowFirmTitle] = useState(
    () => !localStorage.getItem("firmName")
  );

  const showLogOutHandler = () => {
    confirm("Are you sure to logout ?");
    localStorage.removeItem("loginToken");
    localStorage.removeItem("vendorId");
    localStorage.removeItem("firmId");
    localStorage.removeItem("firmName");

    setShowLogOut(false);
    setShowWelcome(false);
    setShowFirmTitle(true);
    setShowUsers(false);
    setShowRestaurant(false);
  };

  const showLoginHandler = () => {
    setShowLogin(true);
    setShowRegister(false);
    setShowFirm(false);
    setShowProduct(false);
    setShowWelcome(false);
    setShowAllProduct(false);
    setShowUsers(false);
    setShowRestaurant(false);
    
  };

  const showRegisterHandler = () => {
    setShowRegister(true);
    setShowLogin(false);
    setShowFirm(false);
    setShowProduct(false);
    setShowWelcome(false);
    setShowAllProduct(false);
    setShowUsers(false);
    setShowRestaurant(false);
  };
  const showFirmHandler = () => {
    if (showLogOut) {
      setShowLogin(false);
      setShowRegister(false);
      setShowFirm(true);
      setShowProduct(false);
      setShowWelcome(false);
      setShowAllProduct(false);
      setShowUsers(false);
      setShowRestaurant(false);
    } else {
      alert("Please Login");
      setShowLogin(true);
    }
  };

  // const showProductHandler = () => {
  //   if (showLogOut) {
  //     setShowProduct(true);
  //     setShowRegister(false);
  //     setShowFirm(false);
  //     setShowLogin(false);
  //     setShowWelcome(false);
  //     setShowAllProduct(false);
  //   } else {
  //     alert("please Login");
  //     setShowLogOut(true);
  //   }
  // };


const showProductHandler = () => {
  if (showLogOut) {
    setShowProduct(true);
    setShowRegister(false);
    setShowFirm(false);
    setShowLogin(false);
    setShowWelcome(false);
    setShowAllProduct(false);
    setShowUsers(false);
    setShowRestaurant(false);
  } else {
    alert("Please Login First");
    setShowLogin(true);
    setShowRegister(false);
    setShowFirm(false);
    setShowProduct(false);
    setShowWelcome(false);
    setShowAllProduct(false);
    setShowRestaurant(false);
  }
};

  const showWelcomeHandler = () => {
    setShowLogOut(true);
    setShowFirmTitle(!localStorage.getItem("firmName"));
    setShowProduct(false);
    setShowRegister(false);
    setShowFirm(false);
    setShowLogin(false);
    setShowWelcome(true);
    setShowAllProduct(false);
    setShowUsers(false);
    setShowRestaurant(false);
  };

  // const showAllProductHandler = () => {
  //   if (showLogOut) {
  //     setShowProduct(false);
  //     setShowRegister(false);
  //     setShowFirm(false);
  //     setShowLogin(false);
  //     setShowWelcome(false);
  //     setShowAllProduct(true);
  //   } else {
  //     alert("please Login");
  //     setShowLogOut(true);
  //   }
  // };

const showAllProductHandler = () => {
  if (showLogOut) {
    setShowProduct(false);
    setShowRegister(false);
    setShowFirm(false);
    setShowLogin(false);
    setShowWelcome(false);
    setShowAllProduct(true);
    setShowUsers(false);
    setShowRestaurant(false);
  } else {
    alert("Please Login First");
    setShowLogin(true);
    setShowRegister(false);
    setShowFirm(false);
    setShowProduct(false);
    setShowWelcome(false);
    setShowAllProduct(false);
    setShowUsers(false);
  }
};  

  const showUserHandler = () => {
    if (!showLogOut) {
      alert("Please Login First");
      setShowLogin(true);
      setShowRegister(false);
      setShowFirm(false);
      setShowProduct(false);
      setShowWelcome(false);
      setShowAllProduct(false);
      setShowUsers(false);
      setShowRestaurant(false);
      return;
    }

    setShowLogin(false);
    setShowRegister(false);
    setShowFirm(false);
    setShowProduct(false);
    setShowWelcome(false);
    setShowAllProduct(false);
    setShowUsers(true);
    setShowRestaurant(false);
  };

  const showRestaurantHandler = () => {
    if (!showLogOut) {
      alert("Please Login First");
      setShowLogin(true);
      setShowRegister(false);
      setShowFirm(false);
      setShowProduct(false);
      setShowWelcome(false);
      setShowAllProduct(false);
      setShowUsers(false);
      setShowRestaurant(false);
      return;
    }

    setShowLogin(false);
    setShowRegister(false);
    setShowFirm(false);
    setShowProduct(false);
    setShowWelcome(false);
    setShowAllProduct(false);
    setShowUsers(false);
    setShowRestaurant(true);
  };

  const handleRestaurantDeleted = () => {
    setShowFirmTitle(true);
    setShowRestaurant(false);
    setShowFirm(true);
    setShowProduct(false);
    setShowAllProduct(false);
    setShowUsers(false);
    setShowWelcome(false);
  };

  const handleFirmAdded = () => {
    setShowFirmTitle(false);
    setShowFirm(false);
    setShowRestaurant(true);
    setShowProduct(false);
    setShowAllProduct(false);
    setShowUsers(false);
    setShowWelcome(false);
  };


  return (
    <div>
      <section className="landingSection">
        <NavBar
          showLoginHandler={showLoginHandler}
          showRegisterHandler={showRegisterHandler}
          showLogOut={showLogOut}
          showLogOutHandler={showLogOutHandler}
        />
        <div className="collectionSection">
          <SideBar
            showFirmHandler={showFirmHandler}
            showProductHandler={showProductHandler}
            showAllProductHandler={showAllProductHandler}
            showUserHandler={showUserHandler}
            showRestaurantHandler={showRestaurantHandler}
            showFirmTitle={showFirmTitle}
            showLoggedIn={showLogOut}
          />
          {showLogin && <Login showWelcomeHandler={showWelcomeHandler} />}
          {showRegister && <Register showLoginHandler={showLoginHandler} />}
          {showFirm && showLogOut && <Addfirm onFirmAdded={handleFirmAdded} />}
          {showProduct && showLogOut && <AddProduct />}
          {showAllProduct && showLogOut && <AllProducts />}
          {showUsers && showLogOut && <UserProfile />}
          {showRestaurant && showLogOut && (
            <RestaurantDetails
              onRestaurantDeleted={handleRestaurantDeleted}
              onAddFirm={showFirmHandler}
            />
          )}
          {showWelcome && <Welcome />}
          {/* <AddProduct /> */}
        </div>
      </section>
    </div>
  );
}

export default LandingPage;
