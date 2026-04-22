import logo from './logo.svg';
import './App.css';

function App() {
  /* creating data set for Restaurant Registration */
 /*  const restaurantData = {
    name: 'Example Restaurant',
    email: 'gmail@example.com'
  }; */
/* shoing in below registration data below */
 /*  const handleShowData = () => {
    document.getElementById('name').textContent = restaurantData.name;
    document.getElementById('email').textContent = restaurantData.email;
  }; */

/* Display multiple data set steo by set iach line by line sow we can understand */
/* below code will auto line code not perfact for each line because effects */
 
 








  /* database connect with atlsa */
 /*  const mongoose = require('mongoose');
  mongoose.connect('mongodb+srv://<username>:<password>@cluster0.mongodb.net/myFirstDatabase?retryWrites=true&w=majority', {
    useNewUrlParser: true,
    useUnifiedTopology: true
  })
  .then(() => console.log('MongoDB connected...'))
  .catch(err => console.log(err)); */
  /* data strore in console  and view */
/*   const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    console.log(data);
    const form = event.target;
    form.reset();
  
  }; */
  const displayData = (data) => {
    document.getElementById('name').textContent = data.name;
    document.getElementById('email').textContent = data.email;
    document.getElementById('password').textContent = data.password;
    document.getElementById('phone').textContent = data.phone;
    document.getElementById('address').textContent = data.address;
  };
  /* Data not displayd what happend  */
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());
    console.log(data);
    displayData(data);
    const form = event.target;
    form.reset();
  };
  /* D:\msc ca exam\my-app\restaurant.json data display on show resturnt data label field ispayed on multiple data field */
/* const handleShowData = () => {
  fetch('/restaurant.json')
    .then(response => response.json())
    .then(data => {
      if (data.length > 0) {
        displayData(data[0]);
      }
    })
    .catch(error => console.error('Error fetching data:', error));
}; */
/* const handleShowData = () => {
  fetch('/restaurant.json')
    .then(response => response.json())
    .then(data => {
      if (data.length > 0) {
        displayData(data[0]);
      }
    })
    .catch(error => console.error('Error fetching data:', error));
}; */
/* const handleShowMultipleData = () => {
  fetch('/restaurant.json')
    .then(response => response.json())
    .then(data => {
      const dataDiv = document.getElementById('data');
      dataDiv.innerHTML = '';
      data.forEach((item) => {
        const dataElement = document.createElement('div');
        dataElement.innerHTML = `
          <p>Name: ${item.name}</p>
          <p>Email: ${item.email}</p>
          <p>Password: ${item.password}</p>
          <p>Phone: ${item.phone}</p>
          <p>Address: ${item.address}</p>
          <hr />
        `;
        dataDiv.appendChild(dataElement);
      });
    })
    .catch(error => console.error('Error fetching data:', error));
} */
/* Error fetching data: SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON[this error show] */
/*  <button onClick={ handleShowMultipleData}>Show Multiple Data</button> 
 button not working */
/*  const handleShowMultipleData = () => {
  fetch('/restaurant.json')
    .then(response => response.json())
    .then(data => {
      const dataDiv = document.getElementById('data');
      dataDiv.innerHTML = '';
      data.forEach((item) => {
        const dataElement = document.createElement('div');
        dataElement.innerHTML = `
          <p>Name: ${item.name}</p>
          <p>Email: ${item.email}</p>
          <p>Password: ${item.password}</p>
          <p>Phone: ${item.phone}</p>
          <p>Address: ${item.address}</p>
          <hr />
        `;
        dataDiv.appendChild(dataElement);
      });
    })
    .catch(error => console.error('Error fetching data:', error));
}; */
/* ?:showing multiple data segment  data on restarunt */
  const multipleData =[
    {
    name: 'Test Restaurant',
    email: 'test@gmail.com',
    password: '978454988',
    phone: '7845217845',
    address: 'Valsad, Gujarat-396001'
    },
    {
    name: 'Meghna Restaurant',
    email: 'meghna@gmail.com',
    password: '978454988',
    phone: '7845217845',
    address: 'Valsad, Gujarat-396001'
    },
    {
    name: 'Ajay Restaurant',
    email: 'ajay@gmail.com',
    password: '978454988',
    phone: '7845217845',
    address: 'Valsad, Gujarat-396001'
    },
   
/* Comment some data for better view */
 ];
  const handleshowmultipleData = () => {
    const dataDiv = document.getElementById('data');
    dataDiv.innerHTML = '';
    multipleData.forEach((data) => {
      const dataElement = document.createElement('div');
      dataElement.innerHTML = `
        <p>Name: ${data.name}</p>
        <p>Email: ${data.email}</p>
        <p>Password: ${data.password}</p>
        <p>Phone: ${data.phone}</p>
        <p>Address: ${data.address}</p>
        <hr />
      `;
      dataDiv.appendChild(dataElement);
    });
  };
  return (
  <div className="App">
    {/* Database connect with mongodb atlas */}
    <h1>Restaurant Registration Form</h1>
    <form onSubmit={handleSubmit}>
      <label>Restaurant Name:
        <input type="text" name="name" />
      </label>
      <br />
      <label>
        Restarunt Gmail:
        <input type="email" name="email" />
      </label>
      <br />
      <label>
        Restaurant Password:
        <input type="password" name="password" />
      </label>
      <br />
      <label>
        Restaurant Phone Number:
        <input type="tel" name="phone" />
      </label>
      <br />
      <label>
        Restaurant Address:
        <input type="text" name="address" />
      </label>
      <br />
      <input type="submit" value="Register" />
    </form>
    {/* <!-- how backend file create vs code -->
     */}{/* 
     how backend file create vs code
     npm init -y
     npm install express mongoose body-parser cors
     touch server.js */}
     {/* form data show on web page */}
     <h1>Restaurant Registration Data</h1>
     <div id="data"></div>
     <label style ={{ display: 'block', marginTop: '20px' }}>  
      Restaurant Name: <span id="name"></span><br />
      Restaurant Email: <span id="email"></span><br />
      Restaurant Password: <span id="password"></span><br />
      Restaurant Phone: <span id="phone"></span><br />
      Restaurant Address: <span id="address"></span><br />
     </label>
      <br />
      
      <div className='work'>
        <h1>Show Restaurant Data</h1>
      <br />
      <button onClick={ handleshowmultipleData}>Show Data</button>
      </div>
   {/*    <button onClick={ handleshowmultipleData}>Show Data</button> */}
   {/* Displayed on beloved data */}
  {/*  <button onClick={ handleShowMultipleData}>Show Data</button> */}
  {/* data not fetiching show problem [App.js:183 Error fetching data: SyntaxError: Unexpected token '<', "<!DOCTYPE "... is not valid JSON
﻿
]*/}
{/* <button onClick={ handleShowMultipleData}>Show Data</button>
 */}
 {/*  <button onClick={ handleShowMultipleData}>Show Multiple Data</button>  */}

    {/*   <label style={{ display: 'block', marginTop: '20px' }}> 
        Restaurant Name: <span id="name"></span><br />    
        Restaurant Email: <span id="email"></span><br />
        Restaurant Password: <span id="password"></span><br />
        Restaurant Phone: <span id="phone"></span><br />
        Restaurant Address: <span id="address"></span><br />
      </label> */}
   
    {/*  <div>
      <h1>Show Multiple Restaurant Data</h1>
      <div id="data">
        {/* Multiple data will be displayed here 
          <br />
          <table>
          
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Password</th>
                <th>Phone</th>
                <th>Address</th>
              </tr>
            </thead>
            <tbody id="data">
              {/* Multiple data will be displayed here
              <tr>
                <td id="name"></td>
                <td id="email"></td>
                <td id="password"></td>
                <td id="phone"></td>
                <td id="address"></td>
              </tr>
            </tbody>
          </table>
        </div>
     </div>*/}
  </div> 
  

  );
}

export default App;
