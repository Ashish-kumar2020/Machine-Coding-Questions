type USERDEATILS = {
  userName: string;
  userEmail: string;
  userPassword: string;
  userAge: number;
};

type USER_PROP = {
  userDetail: USERDEATILS;
  handleVerifyDetails: () => void;
  handleDetails: <K extends keyof USERDEATILS>(
    key: K,
    value: USERDEATILS[K]
  ) => void;
};

const MultiStep2 = ({ userDetail, handleVerifyDetails, handleDetails }: USER_PROP) => {
 
  return <div>
     <div>
        <div>
          <label htmlFor="userAge">UserAge : </label>
          <input
            type="number"
            id="userAge"
            placeholder="Enter UserAge...."
            value={userDetail.userAge}
            onChange={(e) => handleDetails("userAge", Number(e.target.value))}
          />
        </div>
        <div>
          <label htmlFor="userPassword">UserPassword : </label>
          <input
            type="password"
            id="userPassword"
            placeholder="Enter userPassword...."
            value={userDetail.userPassword}
            onChange={(e) => handleDetails("userPassword", e.target.value)}
          />
        </div>
        <button type="button" onClick={handleVerifyDetails}>
          Submit Details
        </button>
      </div>
  </div>;
};

export default MultiStep2;
