// Settings for the Typathon server. Override the port with: PORT=8080 npm start
module.exports={
  PORT:Number(process.env.PORT)||3000,
  POINTS:[10,8,6,5,4,3,2,1], // points for 1st, 2nd, 3rd...; everyone after that who finishes gets the last value
  MAX_NAME:16,
  MAX_TEXT:600,
  COUNTDOWN_SECONDS:3,
  MAX_ROUNDS:9
};
