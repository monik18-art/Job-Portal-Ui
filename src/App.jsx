import React from 'react'
import { Bookmark } from 'lucide-react'
import Card from './commponets/Card'

const App = () => {

 const jobOpenings = [
  {
    id: 1,
    brandLogo: "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg",
    companyName: "Google",
    postName: "Frontend Developer",
    datePosted: "2 days ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Bangalore, India"
  },
  {
    id: 2,
    brandLogo: "https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png",
    companyName: "Meta",
    postName: "React Developer",
    datePosted: "5 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$70/hr",
    location: "Hyderabad, India"
  },
  {
    id: 3,
    brandLogo: "https://1000logos.net/wp-content/uploads/2016/10/Amazon-logo-meaning.jpg",
    companyName: "Amazon",
    postName: "Software Development Engineer Intern",
    datePosted: "1 week ago",
    tag1: "Internship",
    tag2: "Junior Level",
    pay: "$30/hr",
    location: "Chennai, India"
  },
  {
    id: 4,
    brandLogo: "https://www.apple.com/favicon.ico",
    companyName: "Apple",
    postName: "iOS Developer",
    datePosted: "3 weeks ago",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$65/hr",
    location: "Karnataka, India"
  },
  {
    id: 5,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQInFFC4VqxSmT8p0iPkhJq023X1SMiXY2KSTNxfE_Ong&s=10",
    companyName: "Microsoft",
    postName: "Backend Developer",
    datePosted: "6 days ago",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Noida, India"
  },
  {
    id: 6,
    brandLogo: "https://images.ctfassets.net/y2ske730sjqp/5QQ9SVIdc1tmkqrtFnG9U1/de758bba0f65dcc1c6bc1f31f161003d/BrandAssets_Logos_02-NSymbol.jpg?w=940",
    companyName: "Netflix",
    postName: "Senior Software Engineer",
    datePosted: "10 days ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$80/hr",
    location: "Ahemdabad, India"
  },
  {
    id: 7,
    brandLogo: "https://static.vecteezy.com/system/resources/thumbnails/054/650/807/small_2x/nvidia-logo-rounded-nvidia-logo-free-png.png",
    companyName: "NVIDIA",
    postName: "AI/ML Engineer",
    datePosted: "2 weeks ago",
    tag1: "Contract",
    tag2: "Mid Level",
    pay: "$75/hr",
    location: "Pune, India"
  },
  {
    id: 8,
    brandLogo: "https://uxwing.com/wp-content/themes/uxwing/download/brands-and-social-media/adobe-icon.png",
    companyName: "Adobe",
    postName: "UI/UX Developer",
    datePosted: "4 days ago",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$50/hr",
    location: "Noida, India"
  },
  {
    id: 9,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3t1hCFpfJDSvTOSSDq9FfCg6NjBBd_PHxRoAM4_pXF6ccjwGZnc3tFxs&s=10",
    companyName: "Tesla",
    postName: "Embedded Software Engineer",
    datePosted: "5 weeks ago",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "Delhi, India"
  },
  {
    id: 10,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZpEGeu9GgB8BuAty_4PJylmNNJdNRnLIY899FGDX2RiiLkiY8OUb3FYTR&s=10",
    companyName: "OpenAI",
    postName: "AI Research Engineer",
    datePosted: "1 day ago",
    tag1: "Remote",
    tag2: "Mid Level",
    pay: "$95/hr",
    location: "San Francisco, USA"
  },
  {
    id: 11,
    brandLogo: "https://img.icons8.com/color/1200/uber-app.jpg",
    companyName: "Uber",
    postName: "Full Stack Developer",
    datePosted: "8 days ago",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$60/hr",
    location: "Bangalore, India"
  },
  {
    id: 12,
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcToejLHguFcR5iDVa3U7MrPfKqJBIKbRZLBRHUM2cvUtA&s=10",
    companyName: "Salesforce",
    postName: "Cloud Software Engineer",
    datePosted: "2 weeks ago",
    tag1: "Remote",
    tag2: "Senior Level",
    pay: "$72/hr",
    location: "Hyderabad, India"
  }
];

    
  return (
      <div className='parent'>
          {jobOpenings.map(function (elem) {
              return <Card brandLogo={elem.brandLogo} company={elem.companyName} postName={elem.postName} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location ={elem.location} datePosted={elem.datePosted}/>
          })}
          
          
      
      </div>
  )
}

export default App