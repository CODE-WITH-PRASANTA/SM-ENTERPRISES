import React from 'react'
import HomeMain from '../../component/HomeMain/HomeMain'
import HomeTwo from '../../component/HomeTwo/HomeTwo'
import HomeService from '../../component/HomeService/HomeService'
import Homeabout from '../../component/Homeabout/Homeabout'
import HomeReview from '../../component/Homereview/Homereview'
import Homeproducts from '../../component/Homeproducts/Homeproducts'

const Home = () => {
  return (
    <div>
        <HomeMain/>
        <HomeTwo/>
        <HomeService/>
        <Homeproducts/>
        <Homeabout/>
        <HomeReview/>
    </div>
  )
}

export default Home