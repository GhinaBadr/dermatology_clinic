import { useState , useEffect} from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router";
import theme from "../theme/theme";
import { useDispatch, useSelector } from "react-redux";
import { registerUser , loginUser  } from "../features/auth/authThunk";
import img from "../../src/assets/images/logo.png"


export default function Login_Register() {
    const [isLogin, setIsLogin] = useState(true);
    const dispatch = useDispatch();
    const { justLoggedIn, error, user_id,token } = useSelector((state) => state.auth);
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
  
    const handleSubmit = (e) => {
      e.preventDefault();
      dispatch(registerUser({ name, email, password }));
    };

    const handleSubmit2 = (e) => {
      e.preventDefault();
      dispatch(loginUser({ email: email, password }))
    };
    // const HandleGoToHome = () =>{
    //   navigate('/Home');
    // };

  //  useEffect(() => {
  //   if ( token) {
  //     navigate("/Home");
  //   }
  //   console.log(token)
  // }, [token,justLoggedIn, navigate]);
 
  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        // bgcolor: "#f4f2f8",
        bgcolor:"#d44d1a",
      }}
    >
      <Box
        sx={{
          width: 900,
          height: 500,
          display: "flex",
          borderRadius: 4,
          overflow: "hidden",
          position: "relative",
          boxShadow: "0 0 20px rgba(0,0,0,0.1)",
          bgcolor: "#F8FAFC", // او ابيض ناصع #fff
        }}
      >
        <Box
          sx={{
            width: "50%",
            height: "100%",
            bgcolor:theme.palette.primary.main,
            color: "#fff",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            px: 4,
            transition: "0.7s",
            position: "absolute",
            top: 0,
            left: isLogin ? 0 : "50%",
          }}
        >
          <Typography variant="h4" fontWeight={600}>
            {isLogin ? "Welcome" : "Hello, Again"}
          </Typography>

          <Typography sx={{ mt: 1, mb: 3, textAlign: "center", opacity: 0.8 }}>
            {isLogin
              ? "Join Our Unique Platform, Explore a New Experience"
              : "We are happy to see you back"}
          </Typography>

          <Button
            variant="outlined"
            sx={{
              color: "#fff",
              borderColor: "#fff",
              px: 4,
              py: 1,
              ":hover": { borderColor: "#fff", bgcolor: "rgba(255,255,255,0.2)" },
            }}
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "REGISTER" : "LOGIN"}
          </Button>
        </Box>
        <Box
          sx={{
            width: "50%",
            height: "100%",
            position: "absolute",
            right: isLogin ? 0 : "50%",
            transition: "0.7s",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            bgcolor:theme.palette.secondary.main,
            px: 6,
          }}
        >
          {isLogin && (
            <Box  component="form"  sx={{ width: "100%", maxWidth: 320 }}>
              <Typography variant="h4" sx={{color:theme.palette.primary.main,}} fontWeight={600} mb={3}>
                Sign In
              </Typography>
              <TextField fullWidth label="Email" margin="normal"sx={{bgcolor:theme.palette.secondary.main,}} 
              value={email} onChange={(e) => setEmail(e.target.value)} />
              <TextField fullWidth type="password" label="Password" margin="normal"value={password}
               onChange={(e) => setPassword(e.target.value)} />
              <Button 
                onClick={handleSubmit2}
               
                fullWidth
                variant="contained"
                sx={{ mt: 3, bgcolor:theme.palette.primary.main, py: 1.2 }}
              >
                LOGIN
              </Button>
            </Box>
          )}
          {!isLogin && (
            <Box component="form"  sx={{ width: "100%", maxWidth: 320 }}>
              <Typography variant="h4" sx={{color:theme.palette.primary.main,}} fontWeight={600} mb={3}>
                Create Account
              </Typography>

              <TextField fullWidth label="Name" value={name} onChange={(e) => setName(e.target.value)} margin="normal" />
              <TextField fullWidth label="Email"  value={email} onChange={(e) => setEmail(e.target.value)} margin="normal" />
              <TextField fullWidth type="password" label="Password" value={password} onChange={(e) => setPassword(e.target.value)} margin="normal" />

              <Button //onClick={HandleGoToHome}
             
                onClick={handleSubmit}
                fullWidth
                variant="contained"
                sx={{ mt: 3, bgcolor:theme.palette.primary.main, py: 1.2 }}
              >
                REGISTER
              </Button>
            </Box>
          )}
        </Box>
      </Box>
    </Box>
  );
}