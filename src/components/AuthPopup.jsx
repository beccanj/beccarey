import { useState } from "react";
// import { loginUser, registerUser } from "../services/authService";

const AuthPopup = ({ onClose }) => {
  const [username, setUsername] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);

//   const handleSubmit = async () => {
//     setLoading(true);

//     if (!isLogin) {
//       await registerUser(username);
//     }

//     const token = await loginUser(username);
//     localStorage.setItem("token", token);

//     setLoading(false);
//     onClose();
//   };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-md w-80">
        <h3 className="text-lg font-bold mb-4 text-center">
         Login
        </h3>

        <input
          className="border w-full p-2 mb-4"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="bg-[#7A4E2F] w-full py-2 text-white rounded"
        >
            Login
          {/* {loading ? "Please wait..." : isLogin ? "Login" : "Create Account"} */}
        </button>

        <p className="text-sm text-center mt-4">
          {isLogin ? "No account?" : "Already have an account?"}
          <button
            className="text-[#7A4E2F] ml-1 underline"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Create one" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthPopup;
