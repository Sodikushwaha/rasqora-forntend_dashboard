import React from 'react'

function SideBar({showFirmHandler , showProductHandler , showAllProductHandler , showUserHandler, showRestaurantHandler, showFirmTitle, showLoggedIn}) {
  return (
   <div className="sidebarSection">
    <ul>
      {showLoggedIn && showFirmTitle ? <li onClick={showFirmHandler} >Add Firm</li>: ""}
        
      {showLoggedIn && (
        <>
          <li onClick={showProductHandler}>Add Product</li>
          <li onClick={showAllProductHandler}>All Products</li>
          <li onClick={showRestaurantHandler}>Restaurant Details</li>
          <li onClick={showUserHandler}>Users</li>
        </>
      )}
    </ul>
   </div>

  )
}

export default SideBar