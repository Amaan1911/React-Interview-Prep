import React, { useEffect, useRef, useState } from 'react';

const OTP = ({ otpLength = 6 }) => {
  const [otpFields, setOtpFields] = useState(Array(otpLength).fill(""));
  const ref = useRef([]);

  const handleKeyDown = (e, index) => {
    const key = e.key;
    const copyOtpFields = [...otpFields];

    // Handle Backspace
    if (key === "Backspace") {
      if (copyOtpFields[index] === "" && index > 0) {
        ref.current[index - 1]?.focus();
      }
      copyOtpFields[index] = "";
      setOtpFields(copyOtpFields);
      return;
    }

    if(key === "ArrowLeft" && index > 0){
      ref.current[index - 1]?.focus();
      return;
    }
    if(key === "ArrowRight" && index < otpLength - 1){  
        ref.current[index + 1]?.focus();
        return;
    }

    // Allow only digits
    if (!/^[0-9]$/.test(key)) {
      return;
    }

    copyOtpFields[index] = key;
    setOtpFields(copyOtpFields);

    // Move focus to next input
    if (index < otpLength - 1) {
      ref.current[index + 1]?.focus();
    }
  };

  useEffect(()=>{
    ref.current[0]?.focus();
  },[])
  return (
    <div className="container">
      {otpFields.map((value, index) => (
        <input
          key={index}
          type="text"
          maxLength={1}
          value={value}
          ref={(el) => (ref.current[index] = el)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          onChange={(e)=>{
            console.log(e.target.value)
          }}
        />
      ))}
    </div>
  );
};

export default OTP;
