 import './Users.css'
 import img1 from '../assets/i1.svg'
 import img2 from '../assets/u2.svg'
 import img3 from '../assets/u3.svg'

 function Users(){
    return(
        <>
        <div className="container">
      <h1 className="title">Manage Users</h1>

      <div className="cards">
        <div className="card blue">
         <div>
                <p>Total Users</p>
                <h2>6</h2>
              </div>
              <div>
              <img src={img1} alt="" className='i' />
              </div>
        </div>

        <div className="card green">
          <div>
                <p>Active Users</p>
                <h2>5</h2>
              </div>
              <div>
              <img src={img2} alt="" className='i' />
              </div>
        </div>

        <div className="card dark">
          <div>
                <p>Inactive Users</p>
                <h2>1</h2>
              </div>
              <div>
              <img src={img3} alt="" className='i' />
              </div>
        </div>
      </div>

      <div className="search-box">
        <input type="text" placeholder="Search users..." className='s1' />
      </div>

      <div className="table-container">
        <h3>All Users (6)</h3>

        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Joined Date</th>
              <th>Bookings</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>
                <div className="user-info">
                  <div className="profile">J</div>
                  John Doe
                </div>
              </td>
              <td>john@example.com</td>
              <td>1/15/2024</td>
              <td>5</td>
              <td><span className="status active">Active</span></td>
              <td><button className="btn">Deactivate</button></td>
            </tr>

            <tr>
              <td>
                <div className="user-info">
                  <div className="profile">J</div>
                  Jane Smith
                </div>
              </td>
              <td>jane@example.com</td>
              <td>1/10/2024</td>
              <td>3</td>
              <td><span className="status active">Active</span></td>
              <td><button className="btn">Deactivate</button></td>
            </tr>

            <tr>
              <td>
                <div className="user-info">
                  <div className="profile">M</div>
                  Mike Johnson
                </div>
              </td>
              <td>mike@example.com</td>
              <td>1/5/2024</td>
              <td>0</td>
              <td><span className="status inactive">Inactive</span></td>
              <td><button className="btn">Activate</button></td>
            </tr>

            <tr>
              <td>
                <div className="user-info">
                  <div className="profile">S</div>
                  Sarah Williams
                </div>
              </td>
              <td>sarah@example.com</td>
              <td>12/20/2023</td>
              <td>8</td>
              <td><span className="status active">Active</span></td>
              <td><button className="btn">Deactivate</button></td>
            </tr>

            <tr>
              <td>
                <div className="user-info">
                  <div className="profile">T</div>
                  Tom Brown
                </div>
              </td>
              <td>tom@example.com</td>
              <td>1/18/2024</td>
              <td>2</td>
              <td><span className="status active">Active</span></td>
              <td><button className="btn">Deactivate</button></td>
            </tr>

            <tr>
              <td>
                <div className="user-info">
                  <div className="profile">E</div>
                  Emily Davis
                </div>
              </td>
              <td>emily@example.com</td>
              <td>12/15/2023</td>
              <td>6</td>
              <td><span className="status active">Active</span></td>
              <td><button className="btn">Deactivate</button></td>
            </tr>

          </tbody>
        </table>
      </div>
    </div>
        </>
       
    )
 }
 export default Users