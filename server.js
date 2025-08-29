const cors = require('cors');

const express = require('express');
const app = express();
app.use(cors());
app.use(express.json());

const FULL_NAME = "kishan";
const DOB = "13042005";
const EMAIL = "kishan.s2022@vitstudent.ac.in";
const ROLL_NO = "22BCT0238";

const USER_ID = `${FULL_NAME}_${DOB}`;


const IntStr = (s) => /^-?\d+$/.test(s);
const AlpStr = (s) => /^[A-Za-z]+$/.test(s);
const SpecialChar = (s) => /^[^A-Za-z0-9]+$/.test(s);

const alterCapsRev = (lettersArr) => {
  const rev = [...lettersArr].reverse();
  let k = "";
  for (let i = 0; i < rev.length; i++) {
    const ch = rev[i];
    k += i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase();
  }
  return k;
};

app.post("/bfhl", (request, response) => {
  try {
    const data = Array.isArray(request.body?.data) ? request.body.data : null;
    if (!data) {
      return response.status(200).json({
        is_success: false,
        user_id: USER_ID,
        email: EMAIL,
        roll_number: ROLL_NUMBER,
        odd_numbers: [],
        even_numbers: [],
        alphabets: [],
        special_characters: [],
        sum: "0",
        concat_string: "",
        message: "Invalid payload: expected { data: [...] }",
      });
    }
    const oddNum = [];
    const evenNum = [];
    const alphabets = [];
    const specialChars = [];
    const alphaChars = [];
    let sum = 0;
    for (const item of data) {
      const s = String(item);

      if (IntStr(s)) {
        const n = parseInt(s, 10);
        if (Math.abs(n) % 2 === 0) evenNum.push(s);
        else oddNum.push(s);
        sum += n;
      } else if (AlpStr(s)) {
        alphabets.push(s.toUpperCase());
        alphaChars.push(...s.split(""));
      } else if (SpecialChar(s)) {
        specialChars.push(s);
      } else {
        specialChars.push(s);
      }
    }
    const concatString = alterCapsRev(alphaChars);

    return response.status(200).json({
        is_success: true,
        user_id: USER_ID,
        email: EMAIL,
        roll_number: ROLL_NO,
        odd_numbers: oddNum,
        even_numbers: evenNum,
        alphabets,
        special_characters: specialChars,
        sum: String(sum),
        concat_string: concatString,
      });
    } catch (error) {
      return response.status(500).json({
        is_success: false,
        user_id: USER_ID,
        email: EMAIL,
        roll_number: ROLL_NO,
        oddNum: [],
        evenNum: [],
        alphabets: [],
        specialChars: [],
        sum: "0",
        concat_string: "",
        message: error?.message || "Unexpected Error",
      });
    }
  });
  const PORT = 3000;
  app.listen(PORT, () => {
    console.log(`Server : ${PORT}`);
  });