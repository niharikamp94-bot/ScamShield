const $ = (id) => document.getElementById(id);

const translations = {
  en: {
    tagline:"A safer digital life for everyone",navHome:"Home",navChecker:"Check a message",navLink:"Check a link",navLearn:"Learn safety",navHelp:"Emergency help",contrast:"Contrast",
    eyebrow:"YOUR FRIENDLY ONLINE SAFETY COMPANION",heroTitle:"Stay Safe. Stay Smart. Stop Online Scams.",heroText:"A suspicious message can happen to anyone. ScamShield helps you spot warning signs and choose a safer next step—in simple language.",checkMessage:"Check a Message",learnSafety:"Learn Online Safety",privacyNote:"Your checks happen in this browser. Messages are not uploaded or stored.",
    quickOne:"Check suspicious messages",quickOneSub:"SMS, WhatsApp and more",quickTwo:"Look for link warning signs",quickTwoSub:"Without opening the link",quickThree:"Learn at your own pace",quickThreeSub:"Simple, practical safety tips",
    checkerKicker:"MESSAGE SAFETY CHECK",checkerTitle:"Does this message look suspicious?",checkerText:"Paste the message below. ScamShield checks for common warning signs and explains what it finds.",pasteMessage:"Paste SMS or WhatsApp message",messagePlaceholder:"Example: Your bank account will be blocked today. Share your OTP now to verify...",privateBrowser:"🔐 Checked on this device only",analyze:"Analyze Message",clear:"Clear",readAloud:"Read result aloud",messageDisclaimer:"This is an educational warning tool, not a bank or government verification service. A low-risk result does not prove a message is genuine.",
    linkKicker:"LINK SAFETY CHECK",linkTitle:"Pause before opening a link",linkText:"Paste a URL to inspect its visible structure. ScamShield does not visit the website or confirm whether it is safe.",pasteUrl:"Paste suspicious website link",urlPlaceholder:"https://example.com/verify",analyzeLink:"Check Link Warning Signs",urlDisclaimer:"Never enter your password, card details, UPI PIN or OTP on a page opened from an unexpected message.",
    scamKicker:"KNOW THE TRICKS",scamTitle:"Common online scams",scamText:"Scammers often use fear, excitement or urgency to make people act quickly.",otpTitle:"OTP scams",otpText:"Someone asks you to read out a one-time password. A genuine bank will never ask you to share it.",otpExample:"Example: “Tell me the OTP to stop your account being blocked.”",bankTitle:"Bank account scams",bankText:"A caller pretends to be from your bank and asks for your PIN, password or card details.",bankExample:"Example: “Your KYC has expired. Verify now.”",lotteryTitle:"Fake lottery messages",lotteryText:"A message claims you won a prize but asks you to pay a fee first.",lotteryExample:"Example: “You won ₹10 lakh. Pay a release charge.”",upiTitle:"UPI payment scams",upiText:"A fraudster may ask you to scan a QR code or enter your UPI PIN to receive money. You do not enter a PIN to receive money.",upiExample:"Example: “Scan this QR to get your refund.”",jobTitle:"Fake job offers",jobText:"A fake recruiter promises easy income and asks for registration or training fees.",jobExample:"Example: “Earn ₹5,000 daily. Pay a joining fee.”",whatsappTitle:"WhatsApp impersonation",whatsappText:"Someone pretends to be a family member or friend and urgently asks for money.",whatsappExample:"Example: “I lost my phone. Send money to this number.”",phishingTitle:"Phishing links",phishingText:"A fake website copies a trusted brand to steal login or payment details.",phishingExample:"Example: “Click here to update your bank account.”",
    learnKicker:"SMALL HABITS, BIG PROTECTION",learnTitle:"Six safety rules to remember",learnText:"Take your time. It is always okay to stop and ask someone you trust.",tip1Title:"Keep OTPs and PINs private",tip1Text:"Never share your OTP, UPI PIN, ATM PIN or banking password with anyone.",tip2Title:"Avoid unknown payment links",tip2Text:"Do not tap unexpected links or download unknown apps sent by strangers.",tip3Title:"Verify callers independently",tip3Text:"Hang up and call your bank using the number on its official website or card.",tip4Title:"Be careful with free rewards",tip4Text:"Treat surprise prizes, refunds and “limited time” offers with caution.",tip5Title:"Check with someone you trust",tip5Text:"Before sending money, confirm the request by calling the person on a known number.",tip6Title:"Use official contact details",tip6Text:"Contact your bank through its official app, website or printed documents.",
    emergencyKicker:"ACT QUICKLY, STAY CALM",emergencyTitle:"Think you have been scammed?",emergencyText:"Do not feel ashamed. Report it quickly and ask your bank for help.",helplineLabel:"INDIA NATIONAL CYBER CRIME HELPLINE",helplineSub:"Call 1930 as soon as possible if money has been lost.",reportOnline:"Report at cybercrime.gov.in ↗",stepsTitle:"What to do now",step1:"Call 1930 immediately if you made a fraudulent payment.",step2:"Contact your bank using its official number. Ask them to block or secure your account, card or UPI.",step3:"Save messages, phone numbers, transaction IDs and screenshots. Do not delete evidence.",step4:"Report the incident at cybercrime.gov.in and follow the instructions.",step5:"Change affected passwords from a trusted device. Never share a new OTP or PIN.",emergencyNote:"If you are in immediate danger, contact local emergency services. Do not pay anyone who promises to recover your money for a fee.",footerText:"Helping everyone make safer digital choices.",footerDisclaimer:"Educational tool only. Not an official government or bank service."
  },
  kn: {
    tagline:"ಎಲ್ಲರಿಗೂ ಸುರಕ್ಷಿತ ಡಿಜಿಟಲ್ ಜೀವನ",navHome:"ಮುಖಪುಟ",navChecker:"ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ",navLink:"ಲಿಂಕ್ ಪರಿಶೀಲಿಸಿ",navLearn:"ಸುರಕ್ಷತೆ ಕಲಿಯಿರಿ",navHelp:"ತುರ್ತು ಸಹಾಯ",contrast:"ಕಾಂಟ್ರಾಸ್ಟ್",
    eyebrow:"ನಿಮ್ಮ ಸ್ನೇಹಪರ ಆನ್‌ಲೈನ್ ಸುರಕ್ಷತಾ ಸಹಾಯಕ",heroTitle:"ಸುರಕ್ಷಿತರಾಗಿರಿ. ಜಾಗರೂಕರಾಗಿರಿ. ಆನ್‌ಲೈನ್ ವಂಚನೆ ತಡೆಯಿರಿ.",heroText:"ಸಂಶಯಾಸ್ಪದ ಸಂದೇಶ ಯಾರಿಗಾದರೂ ಬರಬಹುದು. ವಂಚನೆಯ ಸೂಚನೆಗಳನ್ನು ಗುರುತಿಸಿ ಸುರಕ್ಷಿತ ಮುಂದಿನ ಹೆಜ್ಜೆ ಆಯ್ಕೆ ಮಾಡಲು ScamShield ಸಹಾಯ ಮಾಡುತ್ತದೆ.",checkMessage:"ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ",learnSafety:"ಆನ್‌ಲೈನ್ ಸುರಕ್ಷತೆ ಕಲಿಯಿರಿ",privacyNote:"ಪರಿಶೀಲನೆ ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲೇ ನಡೆಯುತ್ತದೆ. ಸಂದೇಶಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಅಥವಾ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.",
    quickOne:"ಸಂಶಯಾಸ್ಪದ ಸಂದೇಶ ಪರಿಶೀಲಿಸಿ",quickOneSub:"SMS, WhatsApp ಮತ್ತು ಇತರೆ",quickTwo:"ಲಿಂಕ್‌ನ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳನ್ನು ನೋಡಿ",quickTwoSub:"ಲಿಂಕ್ ತೆರೆಯದೆ ಪರಿಶೀಲಿಸಿ",quickThree:"ನಿಮ್ಮ ವೇಗದಲ್ಲಿ ಕಲಿಯಿರಿ",quickThreeSub:"ಸರಳ ಮತ್ತು ಉಪಯುಕ್ತ ಸುರಕ್ಷತಾ ಸಲಹೆಗಳು",
    checkerKicker:"ಸಂದೇಶ ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆ",checkerTitle:"ಈ ಸಂದೇಶ ಸಂಶಯಾಸ್ಪದವಾಗಿದೆಯೇ?",checkerText:"ಕೆಳಗೆ ಸಂದೇಶವನ್ನು ಅಂಟಿಸಿ. ಸಾಮಾನ್ಯ ಎಚ್ಚರಿಕೆ ಸೂಚನೆಗಳನ್ನು ScamShield ಪರಿಶೀಲಿಸಿ ವಿವರಿಸುತ್ತದೆ.",pasteMessage:"SMS ಅಥವಾ WhatsApp ಸಂದೇಶವನ್ನು ಅಂಟಿಸಿ",messagePlaceholder:"ಉದಾಹರಣೆ: ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆ ಇಂದು ಸ್ಥಗಿತಗೊಳ್ಳುತ್ತದೆ. ಪರಿಶೀಲನೆಗಾಗಿ OTP ನೀಡಿ...",privateBrowser:"🔐 ಈ ಸಾಧನದಲ್ಲೇ ಪರಿಶೀಲನೆ",analyze:"ಸಂದೇಶ ವಿಶ್ಲೇಷಿಸಿ",clear:"ಅಳಿಸಿ",readAloud:"ಫಲಿತಾಂಶವನ್ನು ಓದಿ",messageDisclaimer:"ಇದು ಶಿಕ್ಷಣ ಉದ್ದೇಶದ ಎಚ್ಚರಿಕೆ ಸಾಧನ ಮಾತ್ರ; ಬ್ಯಾಂಕ್ ಅಥವಾ ಸರ್ಕಾರಿ ಪರಿಶೀಲನಾ ಸೇವೆಯಲ್ಲ. ಕಡಿಮೆ ಅಪಾಯದ ಫಲಿತಾಂಶವು ಸಂದೇಶ ನಿಜವೆಂದು ಸಾಬೀತುಪಡಿಸುವುದಿಲ್ಲ.",
    linkKicker:"ಲಿಂಕ್ ಸುರಕ್ಷತಾ ಪರಿಶೀಲನೆ",linkTitle:"ಲಿಂಕ್ ತೆರೆಯುವ ಮೊದಲು ನಿಲ್ಲಿಸಿ",linkText:"URL ಅಂಟಿಸಿ ಅದರ ಗೋಚರ ರಚನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ. ScamShield ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡುವುದಿಲ್ಲ ಅಥವಾ ಅದು ಸುರಕ್ಷಿತವೆಂದು ದೃಢೀಕರಿಸುವುದಿಲ್ಲ.",pasteUrl:"ಸಂಶಯಾಸ್ಪದ ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್ ಅಂಟಿಸಿ",urlPlaceholder:"https://example.com/verify",analyzeLink:"ಲಿಂಕ್ ಎಚ್ಚರಿಕೆ ಸೂಚನೆ ಪರಿಶೀಲಿಸಿ",urlDisclaimer:"ಅನಿರೀಕ್ಷಿತ ಸಂದೇಶದಿಂದ ತೆರೆದ ಪುಟದಲ್ಲಿ ಪಾಸ್‌ವರ್ಡ್, ಕಾರ್ಡ್ ವಿವರ, UPI PIN ಅಥವಾ OTP ನಮೂದಿಸಬೇಡಿ.",
    scamKicker:"ವಂಚನೆಯ ತಂತ್ರಗಳನ್ನು ತಿಳಿಯಿರಿ",scamTitle:"ಸಾಮಾನ್ಯ ಆನ್‌ಲೈನ್ ವಂಚನೆಗಳು",scamText:"ಜನರು ಬೇಗ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳುವಂತೆ ವಂಚಕರು ಭಯ, ಆಸೆ ಅಥವಾ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯನ್ನು ಬಳಸುತ್ತಾರೆ.",otpTitle:"OTP ವಂಚನೆ",otpText:"ಯಾರಾದರೂ OTP ಹೇಳುವಂತೆ ಕೇಳುತ್ತಾರೆ. ನಿಜವಾದ ಬ್ಯಾಂಕ್ ನಿಮ್ಮ OTP ಹಂಚಿಕೊಳ್ಳಲು ಕೇಳುವುದಿಲ್ಲ.",otpExample:"ಉದಾಹರಣೆ: “ಖಾತೆ ಸ್ಥಗಿತವಾಗದಿರಲು OTP ಹೇಳಿ.”",bankTitle:"ಬ್ಯಾಂಕ್ ಖಾತೆ ವಂಚನೆ",bankText:"ಕರೆ ಮಾಡುವವರು ಬ್ಯಾಂಕ್ ಸಿಬ್ಬಂದಿಯಂತೆ ನಟಿಸಿ PIN, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಕಾರ್ಡ್ ವಿವರ ಕೇಳುತ್ತಾರೆ.",bankExample:"ಉದಾಹರಣೆ: “ನಿಮ್ಮ KYC ಅವಧಿ ಮುಗಿದಿದೆ. ಈಗಲೇ ಪರಿಶೀಲಿಸಿ.”",lotteryTitle:"ನಕಲಿ ಲಾಟರಿ ಸಂದೇಶ",lotteryText:"ಬಹುಮಾನ ಗೆದ್ದಿದ್ದೀರಿ ಎಂದು ಹೇಳಿ ಮೊದಲು ಶುಲ್ಕ ಪಾವತಿಸಲು ಕೇಳುತ್ತಾರೆ.",lotteryExample:"ಉದಾಹರಣೆ: “ನೀವು ₹10 ಲಕ್ಷ ಗೆದ್ದಿದ್ದೀರಿ. ಬಿಡುಗಡೆ ಶುಲ್ಕ ಪಾವತಿಸಿ.”",upiTitle:"UPI ಪಾವತಿ ವಂಚನೆ",upiText:"ಹಣ ಸ್ವೀಕರಿಸಲು QR ಸ್ಕ್ಯಾನ್ ಮಾಡಿ ಅಥವಾ UPI PIN ನಮೂದಿಸಿ ಎಂದು ವಂಚಕರು ಕೇಳಬಹುದು. ಹಣ ಸ್ವೀಕರಿಸಲು PIN ನಮೂದಿಸುವುದಿಲ್ಲ.",upiExample:"ಉದಾಹರಣೆ: “ಮರುಪಾವತಿ ಪಡೆಯಲು ಈ QR ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.”",jobTitle:"ನಕಲಿ ಉದ್ಯೋಗ ಆಫರ್",jobText:"ನಕಲಿ ನೇಮಕಾತಿದಾರರು ಸುಲಭ ಆದಾಯದ ಭರವಸೆ ನೀಡಿ ನೋಂದಣಿ ಶುಲ್ಕ ಕೇಳುತ್ತಾರೆ.",jobExample:"ಉದಾಹರಣೆ: “ಪ್ರತಿದಿನ ₹5,000 ಗಳಿಸಿ. ಸೇರ್ಪಡೆ ಶುಲ್ಕ ಪಾವತಿಸಿ.”",whatsappTitle:"WhatsApp ಸೋಗು ಹಾಕುವಿಕೆ",whatsappText:"ಯಾರಾದರೂ ಕುಟುಂಬದವರು ಅಥವಾ ಸ್ನೇಹಿತರಂತೆ ನಟಿಸಿ ತುರ್ತಾಗಿ ಹಣ ಕೇಳುತ್ತಾರೆ.",whatsappExample:"ಉದಾಹರಣೆ: “ನನ್ನ ಫೋನ್ ಕಳೆದುಹೋಯಿತು. ಈ ಸಂಖ್ಯೆಗೆ ಹಣ ಕಳುಹಿಸಿ.”",phishingTitle:"ಫಿಶಿಂಗ್ ಲಿಂಕ್‌ಗಳು",phishingText:"ಲಾಗಿನ್ ಅಥವಾ ಪಾವತಿ ವಿವರ ಕದಿಯಲು ನಕಲಿ ವೆಬ್‌ಸೈಟ್ ನಂಬಿಕೆಯ ಬ್ರ್ಯಾಂಡ್‌ನಂತೆ ಕಾಣುತ್ತದೆ.",phishingExample:"ಉದಾಹರಣೆ: “ಬ್ಯಾಂಕ್ ಖಾತೆ ನವೀಕರಿಸಲು ಇಲ್ಲಿ ಕ್ಲಿಕ್ ಮಾಡಿ.”",
    learnKicker:"ಸಣ್ಣ ಅಭ್ಯಾಸ, ದೊಡ್ಡ ರಕ್ಷಣೆ",learnTitle:"ನೆನಪಿಡಬೇಕಾದ ಆರು ಸುರಕ್ಷತಾ ನಿಯಮಗಳು",learnText:"ಆತುರಪಡಬೇಡಿ. ನಿಲ್ಲಿಸಿ, ನಿಮಗೆ ನಂಬಿಕೆಯಿರುವವರನ್ನು ಕೇಳುವುದು ಯಾವಾಗಲೂ ಸರಿ.",tip1Title:"OTP ಮತ್ತು PIN ರಹಸ್ಯವಾಗಿರಲಿ",tip1Text:"OTP, UPI PIN, ATM PIN ಅಥವಾ ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್ ಯಾರೊಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",tip2Title:"ಅಪರಿಚಿತ ಪಾವತಿ ಲಿಂಕ್‌ಗಳನ್ನು ತಪ್ಪಿಸಿ",tip2Text:"ಅಪರಿಚಿತರು ಕಳುಹಿಸಿದ ಲಿಂಕ್ ತೆರೆಯಬೇಡಿ ಅಥವಾ ಅಪರಿಚಿತ ಆಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ.",tip3Title:"ಕರೆ ಮಾಡುವವರನ್ನು ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ",tip3Text:"ಕರೆ ಕಡಿತಗೊಳಿಸಿ, ಬ್ಯಾಂಕ್‌ನ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಕಾರ್ಡ್‌ನಲ್ಲಿರುವ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ.",tip4Title:"ಉಚಿತ ಬಹುಮಾನಗಳ ಬಗ್ಗೆ ಎಚ್ಚರಿಕೆ",tip4Text:"ಅನಿರೀಕ್ಷಿತ ಬಹುಮಾನ, ಮರುಪಾವತಿ ಮತ್ತು ತುರ್ತು ಆಫರ್‌ಗಳನ್ನು ಎಚ್ಚರಿಕೆಯಿಂದ ನೋಡಿ.",tip5Title:"ನಂಬಿಕೆಯ ವ್ಯಕ್ತಿಯೊಂದಿಗೆ ಪರಿಶೀಲಿಸಿ",tip5Text:"ಹಣ ಕಳುಹಿಸುವ ಮೊದಲು ತಿಳಿದಿರುವ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ ವಿನಂತಿಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",tip6Title:"ಅಧಿಕೃತ ಸಂಪರ್ಕ ವಿವರ ಬಳಸಿ",tip6Text:"ಬ್ಯಾಂಕ್‌ನ ಅಧಿಕೃತ ಆಪ್, ವೆಬ್‌ಸೈಟ್ ಅಥವಾ ಮುದ್ರಿತ ದಾಖಲೆಗಳ ಮೂಲಕ ಸಂಪರ್ಕಿಸಿ.",
    emergencyKicker:"ಶೀಘ್ರ ಕ್ರಮ ಕೈಗೊಳ್ಳಿ, ಶಾಂತವಾಗಿರಿ",emergencyTitle:"ನೀವು ವಂಚನೆಗೆ ಒಳಗಾಗಿದ್ದೀರಾ?",emergencyText:"ನಾಚಿಕೆಪಡಬೇಡಿ. ತಕ್ಷಣ ವರದಿ ಮಾಡಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ಸಹಾಯ ಪಡೆಯಿರಿ.",helplineLabel:"ಭಾರತದ ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ಸಹಾಯವಾಣಿ",helplineSub:"ಹಣ ಕಳೆದುಕೊಂಡಿದ್ದರೆ ಸಾಧ್ಯವಾದಷ್ಟು ಬೇಗ 1930ಕ್ಕೆ ಕರೆ ಮಾಡಿ.",reportOnline:"cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ ↗",stepsTitle:"ಈಗ ಏನು ಮಾಡಬೇಕು",step1:"ಮೋಸದ ಪಾವತಿ ಮಾಡಿದ್ದರೆ ತಕ್ಷಣ 1930ಕ್ಕೆ ಕರೆ ಮಾಡಿ.",step2:"ಬ್ಯಾಂಕ್‌ನ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ. ಖಾತೆ, ಕಾರ್ಡ್ ಅಥವಾ UPI ಸುರಕ್ಷಿತಗೊಳಿಸಲು ಕೇಳಿ.",step3:"ಸಂದೇಶ, ಫೋನ್ ಸಂಖ್ಯೆ, ವ್ಯವಹಾರ ID ಮತ್ತು ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಉಳಿಸಿ. ಸಾಕ್ಷ್ಯ ಅಳಿಸಬೇಡಿ.",step4:"cybercrime.gov.in ನಲ್ಲಿ ಘಟನೆ ವರದಿ ಮಾಡಿ ಮತ್ತು ಸೂಚನೆ ಅನುಸರಿಸಿ.",step5:"ನಂಬಿಕೆಯ ಸಾಧನದಿಂದ ಸಂಬಂಧಿತ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಿಸಿ. ಹೊಸ OTP ಅಥವಾ PIN ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.",emergencyNote:"ತಕ್ಷಣದ ಅಪಾಯವಿದ್ದರೆ ಸ್ಥಳೀಯ ತುರ್ತು ಸೇವೆ ಸಂಪರ್ಕಿಸಿ. ಹಣ ಮರಳಿ ಕೊಡುತ್ತೇವೆ ಎಂದು ಶುಲ್ಕ ಕೇಳುವವರಿಗೆ ಹಣ ಕೊಡಬೇಡಿ.",footerText:"ಎಲ್ಲರೂ ಸುರಕ್ಷಿತ ಡಿಜಿಟಲ್ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಲು ಸಹಾಯ.",footerDisclaimer:"ಶಿಕ್ಷಣ ಉದ್ದೇಶದ ಸಾಧನ ಮಾತ್ರ. ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಅಥವಾ ಬ್ಯಾಂಕ್ ಸೇವೆಯಲ್ಲ."
  }
};

function setLanguage(lang) {
  const dict = translations[lang] || translations.en;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (dict[key]) el.textContent = dict[key];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (dict[key]) el.placeholder = dict[key];
  });
  $("language").value = lang;
  localStorage.setItem("scamshield-language", lang);
  if (!$("messageResult").hidden) analyzeMessage();
  if (!$("urlResult").hidden) analyzeUrl();
}
$("language").addEventListener("change", e => setLanguage(e.target.value));
const savedLang = localStorage.getItem("scamshield-language");
if (savedLang && translations[savedLang]) setLanguage(savedLang);

$("contrastToggle").addEventListener("click", () => {
  const enabled = document.body.classList.toggle("high-contrast");
  $("contrastToggle").setAttribute("aria-pressed", String(enabled));
});
$("menuToggle").addEventListener("click", () => {
  const open = $("mainNav").classList.toggle("open");
  $("menuToggle").setAttribute("aria-expanded", String(open));
  $("menuToggle").textContent = open ? "✕" : "☰";
});
document.querySelectorAll("#mainNav a").forEach(a => a.addEventListener("click", () => {
  $("mainNav").classList.remove("open"); $("menuToggle").setAttribute("aria-expanded","false"); $("menuToggle").textContent="☰";
}));

const messageInput = $("messageInput");
messageInput.addEventListener("input", () => $("charCount").textContent = `${messageInput.value.length} / 3000`);
const rules = [
  {name:"OTP or verification code request", re:/\b(otp|one[- ]time password|verification code|security code)\b/i, weight:5, detail:"The message refers to an OTP or verification code. Never share it with anyone."},
  {name:"PIN, password or banking credential request", re:/\b(up[i]?\s*pin|atm pin|pin number|password|cvv|card number|net.?banking)\b/i, weight:5, detail:"It mentions sensitive banking information. Do not share a PIN, password or card security details."},
  {name:"Urgent threat or account pressure", re:/\b(block(ed|ing)?|suspend(ed)?|deactivat(ed|ion)|urgent|immediately|within\s*\d+\s*(hour|minute)|today|expire[sd]?)\b/i, weight:2, detail:"It creates urgency or threatens account action. Pause and contact the organization using official details."},
  {name:"Payment or money request", re:/\b(pay|payment|transfer|send money|deposit|processing fee|release fee|refund fee|collect request)\b/i, weight:3, detail:"It asks for money or refers to a payment. Verify the request independently before doing anything."},
  {name:"Prize, lottery or reward promise", re:/\b(won|winner|lottery|prize|reward|cashback|free gift|claim your)\b/i, weight:3, detail:"Unexpected prizes and rewards are commonly used to lure people into scams."},
  {name:"Suspicious link included", re:/(https?:\/\/|www\.|bit\.ly|tinyurl|t\.co|wa\.me\/)/i, weight:2, detail:"It contains a web link. Do not open unexpected links; check the sender through a trusted channel."},
  {name:"Impersonation or authority claim", re:/\b(bank officer|customer care|police|income tax|customs|courier|parcel|kyc|aadhaar|account department|support team)\b/i, weight:2, detail:"It may be claiming to represent an organization or authority. Contact that organization independently."},
  {name:"Remote access or app installation request", re:/\b(install|download)\b.{0,45}\b(app|application|apk|screen.?sharing|remote access)\b|\b(anydesk|teamviewer|quick.?support)\b/i, weight:5, detail:"It refers to installing an app or remote-access tool. Do not install it at a caller's request."},
  {name:"Personal information request", re:/\b(aadhaar|pan number|date of birth|full card details|account number)\b/i, weight:2, detail:"It may ask for personal identity or account details. Share them only through verified official channels."}
];
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function currentLang(){return $("language").value;}
function analyzeMessage(){
  const msg=messageInput.value.trim();
  if(!msg){$("messageResult").hidden=false;$("messageResult").innerHTML="<p>Please paste a message first.</p>";$("speakResult").disabled=true;return;}
  if(msg.length>3000){$("messageResult").hidden=false;$("messageResult").innerHTML="<p>Please shorten the message to 3,000 characters or fewer.</p>";$("speakResult").disabled=true;return;}
  const found=rules.filter(r=>r.re.test(msg));
  const score=found.reduce((n,r)=>n+r.weight,0);
  let level="safe", title="Safe-looking (not guaranteed safe)", advice="No common warning pattern was detected by this basic checker. This does NOT prove the message is genuine. If you were not expecting it, verify with the sender using a known phone number.";
  if(score>=7){level="high";title="High Risk";advice="Do not reply, click links, call numbers in the message or send money. Do not share OTPs, PINs or passwords. Contact the organization or person through a number you already trust.";}
  else if(score>=3){level="suspicious";title="Suspicious";advice="Pause. Do not click links or make payments. Check the request using the official app, website or a known phone number. Ask someone you trust if unsure.";}
  const result=$("messageResult");
  result.hidden=false;
  result.innerHTML=`<span class="result-status status-${level}">${title}</span><h3>What we noticed</h3>${found.length?`<ul>${found.map(r=>`<li><b>${escapeHTML(r.name)}:</b> ${escapeHTML(r.detail)}</li>`).join("")}</ul>`:"<p>No listed warning signs were detected in the text.</p>"}<div class="next-step"><b>What should you do?</b><p>${escapeHTML(advice)}</p></div><p class="small-note">Rule-based check only. It cannot confirm who sent the message, verify a bank account, or detect every scam.</p>`;
  $("speakResult").disabled=false;
  $("speakResult").dataset.text=`${title}. ${found.map(r=>r.detail).join(" ")} ${advice}`;
}
$("analyzeBtn").addEventListener("click",analyzeMessage);
$("clearMessage").addEventListener("click",()=>{messageInput.value="";$("charCount").textContent="0 / 3000";$("messageResult").hidden=true;$("speakResult").disabled=true;});
$("speakResult").addEventListener("click",()=>{
  if(!("speechSynthesis" in window)){alert("Text-to-speech is not supported in this browser.");return;}
  speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance($("speakResult").dataset.text || "");
  utterance.lang=currentLang()==="kn"?"kn-IN":"en-IN"; utterance.rate=.88;
  speechSynthesis.speak(utterance);
});

function analyzeUrl(){
  const raw=$("urlInput").value.trim(), box=$("urlResult");
  box.hidden=false;
  if(!raw){box.innerHTML="<p>Please paste a link first.</p>";return;}
  let flags=[];
  let parsed;
  try {
    const normalized=/^[a-z][a-z0-9+.-]*:\/\//i.test(raw)?raw:`https://${raw}`;
    parsed=new URL(normalized);
    if(!["http:","https:"].includes(parsed.protocol)) flags.push("This link does not use the usual HTTP or HTTPS web protocol.");
    if(parsed.protocol==="http:") flags.push("This link uses HTTP rather than encrypted HTTPS.");
    if(parsed.username || parsed.password) flags.push("The URL contains text before the @ symbol that may disguise the real destination.");
    if(parsed.hostname.startsWith("xn--") || parsed.hostname.includes(".xn--")) flags.push("The domain uses encoded characters; look-alike domains can be difficult to spot.");
    if(/\d{1,3}(\.\d{1,3}){3}/.test(parsed.hostname)) flags.push("The address uses a numeric IP address instead of a familiar domain name.");
    if((parsed.hostname.match(/\./g)||[]).length>=4) flags.push("The domain has many sections. Check the actual registered domain carefully.");
    if(/bit\.ly|tinyurl|t\.co|goo\.gl|cutt\.ly|rb\.gy/i.test(parsed.hostname)) flags.push("This is a shortened link, so its final destination is hidden.");
    if(/login|verify|secure|update|wallet|bank|claim|prize|gift|refund|payment|otp/i.test(raw)) flags.push("The URL includes words often used in account-verification, payment or reward lures.");
    if(parsed.hostname.length>45) flags.push("The website domain is unusually long.");
    if(!flags.length) flags.push("No simple URL pattern warning was detected. This does not mean the site is safe or genuine.");
    const high=flags.length>=3 || flags.some(x=>/encoded characters|numeric IP|@ symbol/i.test(x));
    const level=high?"high":flags.length>1?"suspicious":"safe";
    const title=high?"High Risk warning signs":level==="suspicious"?"Suspicious warning signs":"No obvious warning signs found";
    box.innerHTML=`<span class="result-status status-${level}">${title}</span><h3>URL structure check</h3><p><b>Address entered:</b> ${escapeHTML(raw)}</p><ul>${flags.map(f=>`<li>${escapeHTML(f)}</li>`).join("")}</ul><div class="next-step"><b>Important:</b><p>ScamShield has not opened, scanned or independently verified this website. Do not open an unexpected link or enter personal or payment details. Visit the official website by typing its known address yourself.</p></div>`;
  } catch(e) {
    box.innerHTML=`<span class="result-status status-suspicious">Unable to parse link</span><p>This does not look like a complete web address. Check for typing mistakes. Do not open it if you are unsure.</p>`;
  }
}
$("checkUrlBtn").addEventListener("click",analyzeUrl);
$("clearUrl").addEventListener("click",()=>{$("urlInput").value="";$("urlResult").hidden=true;});
$("urlInput").addEventListener("keydown",e=>{if(e.key==="Enter")analyzeUrl();});
