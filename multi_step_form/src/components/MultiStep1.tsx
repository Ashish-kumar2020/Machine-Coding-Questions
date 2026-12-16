import { useState } from "react";
import MultiStep2 from "./MultiStep2";

type UserDetails = {
  userName: string;
  userEmail: string;
  userPassword: string;
  userAge: number;
};

const MultiStep1 = () => {
  const [userDetails, setUserDetails] = useState({
    userName: "",
    userEmail: "",
    userPassword: "",
    userAge: 0,
  });
  const [nextPage, setNextPage] = useState(0);
  const [userVerified, setUserVerified] = useState(false);
  const [userNotVerified, setUserNotVerified] = useState(false);

  const handleVerifyDetails = () => {
    if (nextPage === 0) {
        if (
            userDetails.userName === "ashish" &&
            userDetails.userEmail === "ashishsinghk2020@gmail.com"
        ) {
            setUserNotVerified(false);
            setNextPage(1);
        } else {
            setUserNotVerified(true);
        }
    } 
    else if (nextPage === 1) {
        if (
            userDetails.userAge === 26 &&
            userDetails.userPassword === "abcd"
        ) {
            setUserVerified(true);
            setUserNotVerified(false);
            console.log(userDetails);
        } else {
            setUserNotVerified(true);
        }
    }
};

  const handleDetails = <K extends keyof UserDetails>(
    key: K,
    value: UserDetails[K],
  ) => {
    setUserDetails((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handlePrev = () => {
    setNextPage(0);
    setUserNotVerified(false);
  }
  return (
    <div>
      <h4>Login Form Step 1</h4>

      {nextPage === 0 && <div>
        <div>
          <label htmlFor="userName">UserName : </label>
          <input
            type="text"
            id="userName"
            placeholder="Enter UserName...."
            value={userDetails.userName}
            onChange={(e) => handleDetails("userName", e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="userEmail">UserEmail : </label>
          <input
            type="email"
            id="userEmail"
            placeholder="Enter userEmail...."
            value={userDetails.userEmail}
            onChange={(e) => handleDetails("userEmail", e.target.value)}
          />
        </div>
        <button type="button" onClick={handleVerifyDetails}>
          Verify Details
        </button>
      </div>}

      <button onClick={handlePrev} disabled={nextPage === 0}>Prev Page</button>

      {nextPage === 1 && (
        <MultiStep2
          userDetail={userDetails}
          handleVerifyDetails={handleVerifyDetails}
          handleDetails={handleDetails}
        />
      )}

      {userVerified && <div>User has been verified successfully</div>}
      {userNotVerified && <div>User Not Verified</div>}
    </div>
  );
};

export default MultiStep1;
