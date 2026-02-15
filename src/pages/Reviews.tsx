// SHADOWXLAB - Student Reviews Page
import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CyberGrid, GlowOrb } from "@/components/ui/CyberGrid";
import { ArrowLeft, Quote, Star, Filter } from "lucide-react";
import shadowxLabLogo from "@/assets/shadowxlab-logo.png";

interface Review {
  name: string;
  course: string;
  date: string;
  quote: string;
  avatar: string;
}

const allReviews: Review[] = [
  { name: "Harsh Singh Rajput", course: "Cybersecurity - SOC Analyst", date: "21 Jan, 2026", quote: "He teaches using real-world examples, which makes every concept easy to understand. His way of explaining things makes learning smooth and enjoyable.", avatar: "HS" },
  { name: "Ranjeet Kumar Kushwaha", course: "Cybersecurity - SOC Analyst", date: "20 Jan, 2026", quote: "Sir honestly I love your calmness during class and the way you handle the doubt and all and explaining every concept without any second thoughts and best part you feels the situation of us like when we wants to break or not. Thankyou so much sir.", avatar: "RK" },
  { name: "Vikash M", course: "ITMS (Hardware & Networking)", date: "20 Jan, 2026", quote: "The trainer explained topics in a very clear and easy-to-understand way. Doubts were resolved patiently, and real-world examples helped improve understanding. Overall, the sessions were useful and boosted confidence in technical skills. The sessions were well-structured, interactive, and helped build a strong foundation in core skills.", avatar: "VM" },
  { name: "Anurag", course: "Cyber Security", date: "19 Jan, 2026", quote: "The training sessions have been excellent. The practical analogies you used really helped me understand the concepts clearly. I feel I have a strong grasp of the topics because of your approach. Thank you for making everything so understandable.", avatar: "AN" },
  { name: "Rishabh Tripathi", course: "Cybersecurity - SOC Analyst", date: "19 Jan, 2026", quote: "Overall, a unique and impressive teaching style that made cybersecurity concepts easy to understand.", avatar: "RT" },
  { name: "Sudharshan M", course: "Networking General", date: "19 Jan, 2026", quote: "I was able to Cover many Networking concepts which was very complex in easily understandable manner due to his teaching where he cleared my doubts and taught with real life analogy to prevent me from confusion.", avatar: "SM" },
  { name: "Balaji G", course: "Cybersecurity - SOC Analyst", date: "19 Jan, 2026", quote: "Sir, thank you so much for the wonderful sessions. You explained every concept very clearly with real-time examples, which made learning easy and interesting. I really appreciate the extra time you gave us to refresh ourselves and clarify doubts. Your teaching style is friendly and motivating, and it helped us gain confidence in the subject.", avatar: "BG" },
  { name: "Rahul Kumar", course: "Cyber Security", date: "19 Jan, 2026", quote: "Sir you are amazing and have great skill of explaining the things. Specially connecting to the real world examples and also love the way of your teaching.", avatar: "RK" },
  { name: "Aluru Venkata Abhinava Sujeevan", course: "Cybersecurity - SOC Analyst", date: "19 Jan, 2026", quote: "The way sir explains concepts are next level, even the most complex topic in networking also explained clearly with most relevant real life example which helps me to understand the concept very clearly.", avatar: "AV" },
  { name: "Parinita Singh", course: "Cyber Security", date: "19 Jan, 2026", quote: "I Loved your way of teaching and clearing concepts with real life examples it helps better to understand.", avatar: "PS" },
  { name: "Ipsita M", course: "Cybersecurity - SOC Analyst", date: "22 Dec, 2025", quote: "Naveen provided good understanding of topics, provided materials and discussed practice materials to make my concepts clear.", avatar: "IM" },
  { name: "Madhuraj Yadav", course: "Cyber Security", date: "01 Aug, 2025", quote: "The trainer communicated clearly and effectively. Their pace was appropriate, and they ensured everyone was following along. I also appreciated their openness to questions and the way they handled doubts with patience.", avatar: "MY" },
  { name: "Bestha Sravani", course: "Cyber Security", date: "31 Jul, 2025", quote: "I had a very good experience in this class. The topics were well-organized, and everything was explained clearly. The teacher was knowledgeable and always encouraged us to ask questions. I really liked that the lessons included real-life examples. This helped me understand how to use what I learned in practical situations.", avatar: "BS" },
  { name: "Sudheer", course: "Cybersecurity - SOC Analyst", date: "31 Jul, 2025", quote: "The sessions have been informative and helpful in understanding the core concepts of identifying risks, planning strategies, and making better decisions. The training is well-organized, and the trainers are clear in their explanations. Overall, it has been a valuable learning experience.", avatar: "SU" },
  { name: "Neeradi Keerthi", course: "Cyber Security", date: "31 Jul, 2025", quote: "I would like to thank the trainer for conducting the session effectively. The training was well-structured covering all the key concepts in a clear and understandable manner. Real-world examples and hands-on activities made the learning easy for me.", avatar: "NK" },
  { name: "Anish Kumar", course: "Cybersecurity - SOC Analyst", date: "31 Jul, 2025", quote: "I'm currently attending Cybersecurity SOC Analyst training, and the experience has been excellent so far. Every topic is explained clearly and in detail, making complex concepts easy to understand. The instructor communicates very well and takes the time to address each student's doubts one-on-one.", avatar: "AK" },
  { name: "Fiza", course: "Cyber Security", date: "31 Jul, 2025", quote: "The delivery of content is very clear and I'm understanding it well. The labs are explained in detail and got hands on experience.", avatar: "FZ" },
  { name: "Ch Vijay Kumar", course: "Cyber Security", date: "31 Jul, 2025", quote: "The trainer is highly knowledgeable and skilled in cyber security. They explain complex topics clearly and make learning easy and engaging. With effective teaching methods and real-world examples, the trainer helps students understand each concept thoroughly.", avatar: "CV" },
  { name: "Ananya Sharma", course: "Cyber Security", date: "31 Jul, 2025", quote: "I had a great learning experience under Naveen sir's guidance in cybersecurity training. His teaching style is clear and practical, which really helped me understand the core concepts like networking, system security, and threat analysis more effectively.", avatar: "AS" },
  { name: "Chandrasekhar", course: "Cyber Security", date: "31 Jul, 2025", quote: "I learned the new concepts and new tools from the training. I appreciate the trainer for way of explaining the concepts and solving the problems.", avatar: "CH" },
  { name: "Dikshitha Surapureddy", course: "Cyber Security", date: "31 Jul, 2025", quote: "It was a good learning experience till now. I understood the concepts well and looking forward for the new concepts. Explanation of concepts and pace of teaching was good. Sir has been clearing all the doubts within the session.", avatar: "DS" },
  { name: "J Deekshitha", course: "Cyber Security", date: "31 Jul, 2025", quote: "Neat and clear explanation of each and every topic. Roleplay and hands-on made the topics more clear. Training style very different.", avatar: "JD" },
  { name: "Tanguturi Sai Pravallika", course: "Cyber Security", date: "31 Jul, 2025", quote: "It is a good experience. He explained everything in a clear and simple way. Whenever we had doubts, he patiently cleared them. He made complex topics easy to understand and was very supportive.", avatar: "TP" },
  { name: "Nalla Uday Reddy", course: "Cyber Security", date: "31 Jul, 2025", quote: "The trainer was extremely knowledgeable and delivered the sessions with clarity and confidence. Their ability to explain complex topics in a simple and engaging manner made the learning process smooth and enjoyable.", avatar: "NU" },
  { name: "Mallampati Madhu Sree", course: "Cyber Security", date: "31 Jul, 2025", quote: "The cybersecurity training experience under your guidance has been really helpful. The hands-on labs have made a big difference - they help reinforce the concepts by letting us apply what we're learning in real scenarios.", avatar: "MM" },
  { name: "P Sumanth Reddy", course: "Cyber Security", date: "31 Jul, 2025", quote: "Explains concepts clearly and keeps the class engaging and interactive. His explanations are clear, concise, and easy to follow, even for complex topics.", avatar: "PS" },
  { name: "Kona Hemanth", course: "Cyber Security", date: "31 Jul, 2025", quote: "Very impressed by how the trainer broke down complex risk frameworks into easy-to-understand segments. He encouraged questions and made sure every student was on the same page before moving forward.", avatar: "KH" },
  { name: "Prasanna Teerdhala", course: "Cyber Security", date: "31 Jul, 2025", quote: "The cybersecurity training has been beneficial so far. I'm still learning, but I've already understood many basic concepts like network security, ISO 27001, and some tools like Nmap and Wireshark. Our sir explains things clearly with good examples.", avatar: "PT" },
  { name: "Etta Padmaja", course: "Cyber Security", date: "31 Jul, 2025", quote: "It was a great experience. I learnt new skills. And moreover I gained new experience. And the positive outcomes achieved.", avatar: "EP" },
  { name: "Alisam Sri Sai Thanmai", course: "Cyber Security", date: "31 Jul, 2025", quote: "This course truly elevating my understanding of risk management and strategic security planning. The trainer is incredibly knowledgeable and had a unique ability to breakdown complex concepts into digestible practical lessons.", avatar: "AT" },
  { name: "Utkarsh Naik", course: "Cyber Security", date: "31 Jul, 2025", quote: "I had a great learning experience. The trainer explained complex topics clearly and encouraged interaction with real-world examples. Very supportive and knowledgeable!", avatar: "UN" },
  { name: "Rasupalli Venkateswara", course: "Cyber Security", date: "31 Jul, 2025", quote: "I learned the new concepts and new tools from the training. I appreciate the trainer for way of explaining the concepts and solving the problems.", avatar: "RV" },
  { name: "Boddapu Manjulatha", course: "Cyber Security", date: "31 Jul, 2025", quote: "Learning cybersecurity from you has been a really good experience for me. At first, I didn't have much confidence in understanding technical topics like encryption, firewalls, or frameworks like ISO and NIST. But your way of teaching made all the difference.", avatar: "BM" },
  { name: "Ragini Battini", course: "Cyber Security", date: "31 Jul, 2025", quote: "It was excellent. As I'm very new to this technology I gained hands on experience on performing labs.", avatar: "RB" },
  { name: "Abhishek Ranjan", course: "Cyber Security", date: "31 Jul, 2025", quote: "Sir is very cooperative. He makes us understand each concepts. He focuses more on practical which is good for we people.", avatar: "AR" },
  { name: "Chakali Naresh", course: "Cyber Security", date: "31 Jul, 2025", quote: "Our cybersecurity trainer is a true expert who makes complex topics easy to understand. He always encourages questions and supports us with real-world examples. His dedication and passion for training inspire every student in the class.", avatar: "CN" },
  { name: "Vignesh Gaganam", course: "Cyber Security", date: "31 Jul, 2025", quote: "Highly knowledgeable and engaging cybersecurity trainer. Explained complex topics clearly with valuable hands-on sessions. Great for building real-world skills.", avatar: "VG" },
  { name: "Bhargavi Chenu", course: "Cyber Security", date: "31 Jul, 2025", quote: "The teaching was clear, engaging, and well-structured, with practical examples, patience, and effective guidance that made learning easier and enjoyable.", avatar: "BC" },
  { name: "Harish M", course: "Cyber Security", date: "31 Jul, 2025", quote: "He explains every concept clearly and step by step. The teaching style is easy to follow and makes complex topics understandable. I've gained a solid foundation in cybersecurity through this training.", avatar: "HM" },
  { name: "Akshat Sahu", course: "Cyber Security", date: "31 Jul, 2025", quote: "It has been a truly enriching experience. The way the concepts were explained—striking a perfect balance between theoretical understanding and practical application—greatly helped us grasp the topics more effectively.", avatar: "AS" },
  { name: "Venkata Vamsi Krishna Kolipakula", course: "Cyber Security", date: "31 Jul, 2025", quote: "I had a great experience while learning under the guidance of Mr.Naveen. With his experience I was able to easily understand what are all the mistakes I am doing and how to minimize them.", avatar: "VK" },
  { name: "Harsh", course: "Cyber Security", date: "30 Jul, 2025", quote: "I loved your way of explanation of a concept. The concepts offered by you give a theoretical knowledge and hands on practical training. Now I feel confident in this role because of you.", avatar: "HA" },
  { name: "Deepa A", course: "Cyber Security", date: "30 Jul, 2025", quote: "He is an excellent trainer who ensures everyone understands the concepts by explaining them with real-time examples.", avatar: "DA" },
  { name: "Sahas Hemantrao Kulat", course: "Cyber Security", date: "06 Jun, 2025", quote: "As I was from Information Technology background though I had not learnt anything regarding cybersecurity as it was an elective subject so now I can relate and know how crazy cybersecurity is because you taught so well.", avatar: "SK" },
  { name: "Anem Dhiraj Kumar", course: "Cybersecurity - SOC Analyst", date: "06 Jun, 2025", quote: "The Teaching is so good, and the way he clarifies students' doubts is excellent. The main thing is the way he interacts with the students, the way he makes students comfortable to understand things is so nice.", avatar: "AD" },
  { name: "Mutyala Chaitanya Sai Sriram Srinivas", course: "Cyber Security", date: "05 Jun, 2025", quote: "The way Naveen Kumar Yadav Sir teaches is truly amazing. He presents each subject in an understandable and straightforward manner. What I appreciate most about him is that he never merely presents theory; instead, he always makes a connection to actual circumstances.", avatar: "MC" },
  { name: "Padasala Vaishnavi", course: "Cyber Security", date: "05 Jun, 2025", quote: "Great training session! The way of explaining concepts clearly and engaged us effectively and inspired us.", avatar: "PV" },
  { name: "Maddineni Manjunadh", course: "Cyber Security", date: "05 Jun, 2025", quote: "The training is going on excellent because of things like explaining the topics with bullet points, giving definitions with examples, giving real-world examples so that students can understand, explaining labs, and dividing students into different teams so that they can communicate with each other.", avatar: "MJ" },
  { name: "Sukanya Budala", course: "Cyber Security", date: "05 Jun, 2025", quote: "I entered this course with very little knowledge about Cyber Security and Risk Management. On the very first day, you clearly explained the key role that CRS plays in any organization and why it is so important. Your explanation was excellent.", avatar: "SB" },
  { name: "Chava Haripriya", course: "Cyber Security", date: "05 Jun, 2025", quote: "It was very wonderful journey. I have learned a lot from this training and sir was very interactive. You are making us very comfortable to get interact with you and others. I want to extend my sincere appreciation for the exceptional training session you delivered on cybersecurity.", avatar: "CH" },
  { name: "Tanguturu Manasa", course: "Cyber Security", date: "05 Jun, 2025", quote: "Interactive and engaging way of training. Practical learning with real life examples which helps to be understandable easily.", avatar: "TM" },
  { name: "Vinnakota Mani Deepthi", course: "Cyber Security", date: "05 Jun, 2025", quote: "Sir the cybersecurity training by you was very helpful and fun. You used to be just like a student, so you understood how to explain things in a way we can relate to. Instead of just giving book theory, you shared many outside and real-world concepts.", avatar: "VD" },
  { name: "Tapan Ch.", course: "Cyber Security", date: "05 Jun, 2025", quote: "Able to learn Cybersecurity in a simple way as the trainer is very friendly and knows how to balance the training session.", avatar: "TC" },
  { name: "Guru Vishnu Chaitanya Gupta Makam", course: "Cyber Security", date: "05 Jun, 2025", quote: "Explaining the topics clearly and made the session easy to understand. They were knowledgeable, interactive, and handled questions well. Overall, it was a helpful and engaging session.", avatar: "GV" },
  { name: "Beere Shyamsundar", course: "Cyber Security", date: "05 Jun, 2025", quote: "What I especially appreciated was the balance between theory and practical examples, which made the concepts much more relatable. It also improved my decision-making and analytical skills in a business risk context.", avatar: "BS" },
  { name: "Yuvraj Singh Chauhan", course: "Cyber Security", date: "05 Jun, 2025", quote: "Sir is great at explaining even the most complex topics with ease using real life examples which also keeps us engaged through and through. He frequently asks us to be a part of discussion and that made me more confident.", avatar: "YS" },
  { name: "Dhana Lakshmi Rangineni", course: "Cyber Security", date: "05 Jun, 2025", quote: "Teaching is very good and very interactive while teaching also explanation is good. Giving practical knowledge is also the good part and interesting.", avatar: "DL" },
  { name: "Ram Manikanth", course: "Cybersecurity - SOC Analyst", date: "05 Jun, 2025", quote: "Lab Practice was Excellent. Interaction with Students was nice. Making all the students involved in the activity.", avatar: "RM" },
  { name: "Alok Baral", course: "Cyber Security", date: "05 Jun, 2025", quote: "Amazing experience. I learned new technologies. Explore new website. Way of teaching is friendly. Practical knowledge, labs and group discussion is part of teaching.", avatar: "AB" },
  { name: "Tanmay Gangurde", course: "Cybersecurity - SOC Analyst", date: "05 Jun, 2025", quote: "Sir is giving good explanation of concepts as well as providing good notes which are on point. Also practical things are good. By giving practical example is good to understand concepts.", avatar: "TG" },
  { name: "Sirivuri Venkata Siva Varma", course: "Cyber Security", date: "05 Jun, 2025", quote: "I sincerely thank you, sir, for your excellent guidance and support throughout this lab activity. Your clear explanations, patient teaching, and real-life examples made complex topics easy to understand.", avatar: "SV" },
  { name: "Vishal Kumawat", course: "Cyber Security", date: "05 Jun, 2025", quote: "I got a chance to get Cyber Security Training from Naveen Sir. The journey was very interesting. He has a unique style of teaching focusing more on practical knowledge. He used to create groups of people and assign tasks.", avatar: "VK" },
  { name: "Kunal Bhardwaj", course: "Cyber Security", date: "05 Jun, 2025", quote: "The way of training is very good. Sir, taught the topics in a very interesting way. I had a great time getting training from sir.", avatar: "KB" },
  { name: "Vishal Gurudasani", course: "Cyber Security", date: "05 Jun, 2025", quote: "Learning from an experienced tutor like him is very amazing. He facilitates a very engaging class that makes it simple to get practical cybersecurity knowledge.", avatar: "VG" },
  { name: "Nithin Kumar Maryala", course: "Cyber Security", date: "05 Jun, 2025", quote: "Good in explanation of concept and clarifying the doubt within the class only and nice practical explanation working with us.", avatar: "NM" },
  { name: "Murali Valluru", course: "Cyber Security", date: "15 Mar, 2025", quote: "If you're looking for a trainer who is supportive, experienced, and results-driven, I highly recommend Naveen Kumar Yadav sir!", avatar: "MV" },
  { name: "Abhyuday Pratap Singh", course: "Cyber Security", date: "15 Mar, 2025", quote: "The learning experience was good and the way of teaching was also very good. All the sessions are very interactive.", avatar: "AP" },
  { name: "Varshini", course: "Cyber Security", date: "15 Mar, 2025", quote: "Learning cybersecurity under Naveen sir, was insightful and practical, making complex concepts easy to grasp and apply. Good Explanation and cover all concepts.", avatar: "VA" },
  { name: "Sailendra", course: "Cyber Security", date: "15 Mar, 2025", quote: "Naveen Sir was very supportive throughout the training. He explained everything in a practical way, making it easy to understand.", avatar: "SA" },
  { name: "Krishna Kumar Pandey", course: "Cyber Security", date: "15 Mar, 2025", quote: "It was a great experience with a unique teaching approach. The content selection was excellent, and I truly enjoyed the training.", avatar: "KP" },
  { name: "Sahith Kotha", course: "Cyber Security", date: "15 Mar, 2025", quote: "I had an excellent learning experience. The IAM (Identity and Access Management) training was conducted with great clarity and a well-structured approach. The instructor's pace of teaching was perfect, making it easy to grasp complex IAM concepts.", avatar: "SK" },
  { name: "Rupashree Roy", course: "Cyber Security", date: "15 Mar, 2025", quote: "It was a wonderful experience, no words to appreciate his teaching techniques, the way he guided us is so unique.", avatar: "RR" },
  { name: "Arnav Kumar", course: "Cyber Security", date: "15 Mar, 2025", quote: "Sir, your teaching methods are highly effective. I find that I am able to grasp every concept you explain, whether it's the practical aspects of the lab or the theoretical concepts. Your approach makes learning engaging and clear.", avatar: "AK" },
  { name: "Nikhil", course: "Cyber Security", date: "15 Mar, 2025", quote: "The training was incredibly engaging and interactive, making complex IDAM concepts easy to understand. The trainer's approach fostered active participation, discussions, and hands-on learning, which greatly enhanced my understanding.", avatar: "NI" },
  { name: "Md Afnan", course: "Cyber Security", date: "15 Mar, 2025", quote: "Unique way of teaching. Your instructional strategies effectively engage students, making learning a dynamic and enjoyable experience. Your lessons are well-structured.", avatar: "MA" },
  { name: "Vansh", course: "Cyber Security", date: "15 Mar, 2025", quote: "I had my identity and access management training under Naveen sir's guidance, his way of teaching is exceptionally impactful.", avatar: "VA" },
  { name: "Madhumita Das", course: "Cyber Security", date: "15 Mar, 2025", quote: "Naveen Sir is an outstanding mentor who simplifies complex concepts with clarity and real-world relevance. His patience, approachability, and dedication make learning engaging and effective.", avatar: "MD" },
  { name: "Renukuntla Anwesh", course: "Cyber Security", date: "15 Mar, 2025", quote: "Super teaching excellent lab explanation and can able solve problem by myself with sir's explanation.", avatar: "RA" },
  { name: "Shaik Haseena Begum", course: "Cyber Security", date: "04 May, 2024", quote: "Excellent pace and use of time. Well delivered. Good subject knowledge. Training has already been put into practice.", avatar: "SH" },
  { name: "S Hemanth Kumar", course: "Cyber Security", date: "04 May, 2024", quote: "Very well explained each and every concepts, clearing all the doubts by asking fellow students every time and making comfortable to ask out every student, we are lucky to get assigned by Naveen sir.", avatar: "HK" },
  { name: "Kusuma Vemu", course: "Cyber Security", date: "04 May, 2024", quote: "It is good to learn cyber security and your explanation is very clear and understandable. Learn more reach our goals.", avatar: "KV" },
  { name: "Kolla Tulasi", course: "Cyber Security", date: "03 May, 2024", quote: "Explanation of concepts with reference topics and links. And clarification of doubts in every phase. Thank you.", avatar: "KT" },
  { name: "Jarugula Akhil", course: "Cyber Security", date: "24 May, 2024", quote: "Excellent pace and use of time. Well delivered. Good subject knowledge. I appreciate your dedication to helping us grow professionally.", avatar: "JA" },
  { name: "Swapna Mandarapu", course: "Cyber Security", date: "03 May, 2024", quote: "Way of explanation is good and clearing the doubts. But one thing is explain commands with the scenarios.", avatar: "SM" },
  { name: "Sravani Moorthala", course: "Windows", date: "03 May, 2024", quote: "Pace of teaching, clearing doubts in the class was good and handbook and handbook practice was very good.", avatar: "SM" },
  { name: "Shruti M", course: "Cyber Security", date: "03 May, 2024", quote: "It was great learning, I can understand every topic of cybersecurity and doubts will be cleared at that time only.", avatar: "SM" },
  { name: "Parth K", course: "Cyber Security", date: "03 May, 2024", quote: "Learning new technologies with an enthusiastic trainer is like a cherry on a cake, clearing doubts and making understand the concept rather than just completing topics is great.", avatar: "PK" },
  { name: "Lakkoji Jagadeesh", course: "Cyber Security", date: "03 May, 2024", quote: "Sir teaching is very good and he clarifies everyone doubts, even if we hesitate to ask doubts he will give liberty and he is very friendly.", avatar: "LJ" },
  { name: "Pooja Mukartihal", course: "Cyber Security", date: "03 May, 2024", quote: "I am getting the things explained during the sessions. I learn a lot of very useful information. The hands-on helps a lot to understand the things and I'm enjoying sir. Thank you.", avatar: "PM" },
  { name: "Suryanarayanan P", course: "Cyber Security", date: "03 May, 2024", quote: "I wanted to express my sincere appreciation for your exceptional guidance during the cybersecurity fundamentals training. Your expertise, patience, and commitment to helping me understand the core concepts have been invaluable.", avatar: "SP" },
  { name: "Aishwarya Edamma", course: "Cyber Security", date: "03 May, 2024", quote: "I like the way of teaching and doubts clarification. And also the way of interaction that makes the session interesting.", avatar: "AE" },
  { name: "Jami Anil", course: "Cyber Security", date: "03 May, 2024", quote: "I like your way of teaching. You keep your energy level from starting to ending of the session. You will interact with each and every one in the session and clear everyone's doubt.", avatar: "JA" },
  { name: "Tasmiya", course: "Cyber Security", date: "03 May, 2024", quote: "You are doing good sir. Coming to theory, I am learning a lot by listening to classes and reading. You are doing well sir.", avatar: "TA" },
  { name: "Astik Agrawal", course: "Cyber Security", date: "03 May, 2024", quote: "The way of teaching us is very good, sir is so dedicated as well as very proficient in delivering the lectures, we are so glad to have such trainer.", avatar: "AA" },
  { name: "Bharath Regichettu", course: "Cyber Security", date: "03 May, 2024", quote: "The way you are explaining the concepts and lab practicals are good. Clearing doubts for all. Mostly, having more patience.", avatar: "BR" },
  { name: "Navya", course: "Cyber Security", date: "03 May, 2024", quote: "Good subject knowledge, very good and professional trainer. I enjoyed and found this training most helpful. Thank you.", avatar: "NA" },
  { name: "Derangula Bhagyasree", course: "Cyber Security", date: "03 May, 2024", quote: "Thank for giving me opportunity to share my training experience sir. I understand the concepts clearly and habituated to your teaching sir, the classes are very interesting and informative.", avatar: "DB" },
  { name: "Sirla Bhavanikumari", course: "Cyber Security", date: "03 May, 2024", quote: "I heard his classes. He explained classes good. He makes students motivated. If we ask doubts he could explain as many as we understand.", avatar: "SB" },
  { name: "N Siva Kumar", course: "Cyber Security", date: "03 May, 2024", quote: "Teaching is good and way of explain is excellent. Interactive with all the students. Friendly nature - students freely ask their doubt with sir. Each and every student clears the doubt at any time.", avatar: "NS" },
  { name: "Dinesh Singh", course: "Cyber Security", date: "03 May, 2024", quote: "Naveen sir's teaching method is very good, and I feel he has a lot of experience. He explains any topic easily. I have learnt a lot from Naveen sir. Through their actions and words, they exemplify qualities like honesty, integrity, and empathy.", avatar: "DS" },
  { name: "Soumya Sri", course: "Cyber Security", date: "03 May, 2024", quote: "Good communication with students. Clear explanation. Clarifying all the doubts. Thank you for a great course.", avatar: "SS" },
  { name: "Polumuri Praveen Kumar", course: "Cyber Security", date: "03 May, 2024", quote: "I like your way of teaching sir and explaining the doubts clearly till we got about it. You give many sources to us for understanding.", avatar: "PP" },
  { name: "Guruprasad R", course: "Cyber Security", date: "03 May, 2024", quote: "Very good trainer and clearing doubts very well and I understand every concept which you are teaching sir, and also sir is very friendly with us.", avatar: "GR" },
  { name: "Gorli Divya", course: "Cyber Security", date: "03 May, 2024", quote: "Very good at explanation. Each and every topic we feel new to learn and interesting too. We can understand very easily while practicing also.", avatar: "GD" },
  { name: "Naga Lakshmi Gondesi", course: "Cyber Security", date: "03 May, 2024", quote: "You are the best trainer I have ever seen. In my college days also I haven't communicated like this.", avatar: "NL" },
  { name: "Merrin Joseph", course: "Cyber Security", date: "21 Mar, 2024", quote: "The trainer gave very good delivery and kept everyone engaged and made the subject interesting. I found it a very useful and insightful course for highlighting the potential and risks of cyber-attacks on organisations.", avatar: "MJ" },
  { name: "Vaishnavi Govindarajula", course: "Cyber Security", date: "19 Mar, 2024", quote: "Yeah it's good experience of learning subject with practical knowledge and I am very happy with my experience.", avatar: "VG" },
  { name: "Sushma", course: "Cyber Security", date: "19 Mar, 2024", quote: "It was a great experience and the classes are easily understandable and loved the way of the teaching.", avatar: "SU" },
  { name: "G. Priyanka", course: "Cyber Security", date: "19 Mar, 2024", quote: "Yeah it's a wonderful experience that what I learned from this classes and absolutely good teaching.", avatar: "GP" },
  { name: "Suddapalli Druga Viswanadh", course: "Windows", date: "19 Mar, 2024", quote: "Excellent communication, well communication with the students, clear doubts in the session and clarification excellent delivery subject to student.", avatar: "SV" },
  { name: "Avinash", course: "Windows", date: "19 Mar, 2024", quote: "Loved the way of delivering content with a cool personality in a friendly manner and understood easily.", avatar: "AV" },
  { name: "Vamsi", course: "Windows", date: "19 Mar, 2024", quote: "I have gained excellent knowledge on service desk training through Naveen, he is a good teaching trainer.", avatar: "VA" },
  { name: "Hritik Mumbarkar", course: "Networking General", date: "30 Oct, 2023", quote: "He is very good at teaching and engaging students in other activities too. He has helped me grow in my career.", avatar: "HM" },
  { name: "Vanishri Masanaik", course: "Kali Linux", date: "30 Oct, 2023", quote: "Explanation about commands, execution are clearly learned. I got more information about Kali Linux.", avatar: "VM" },
  { name: "Sachin Kuranalli", course: "Kali Linux", date: "30 Oct, 2023", quote: "I had a fantastic experience with my trainer. His teaching was excellent, and he made complex topics easy to understand. I greatly appreciate his dedication and the positive impact it had on my learning.", avatar: "SK" },
  { name: "Venu", course: "Kali Linux", date: "30 Oct, 2023", quote: "Good teaching expert. I learned lot of things from him. Actually I learnt new things. Thank you for your guidance sir.", avatar: "VE" },
];

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const Reviews = () => {
  const trustpilotRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<string>("all");

  useEffect(() => {
    if ((window as any).Trustpilot && trustpilotRef.current) {
      (window as any).Trustpilot.loadFromElement(trustpilotRef.current);
    }
  }, []);
  
  const courses = [...new Set(allReviews.map(r => r.course))];
  
  const filteredReviews = filter === "all" 
    ? allReviews 
    : allReviews.filter(r => r.course === filter);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 border-b border-border/50 bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img src={shadowxLabLogo} alt="SHADOWXLAB" className="w-12 h-12 object-contain" />
            <div className="hidden sm:block">
              <h1 className="font-display font-bold text-lg">
                SHADOW<span className="text-primary">X</span>LAB
              </h1>
              <p className="text-xs text-muted-foreground">Centre for Cybersecurity Excellence</p>
            </div>
          </Link>
          
          <Link to="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-24 pb-12 relative overflow-hidden">
        <CyberGrid className="absolute inset-0 opacity-30" />
        <GlowOrb className="top-0 right-1/4" size="lg" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="text-center max-w-3xl mx-auto"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 mb-6">
              {[1,2,3,4,5].map(i => (
                <Star key={i} className="w-6 h-6 fill-primary text-primary" />
              ))}
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="font-display text-4xl md:text-5xl font-bold mb-4">
              Student <span className="text-primary">Reviews</span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-6">
              Real feedback from {allReviews.length}+ students who transformed their careers with SHADOWXLAB
            </motion.p>

            <motion.div variants={fadeInUp} className="flex items-center justify-center gap-4 text-sm">
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
                <Quote className="w-4 h-4 text-primary" />
                <span className="text-primary font-medium">{allReviews.length} Verified Reviews</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-6 border-y border-border/50 bg-secondary/20">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            <Filter className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <Button
              variant={filter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("all")}
              className="flex-shrink-0"
            >
              All Courses
            </Button>
            {courses.slice(0, 5).map(course => (
              <Button
                key={course}
                variant={filter === course ? "default" : "outline"}
                size="sm"
                onClick={() => setFilter(course)}
                className="flex-shrink-0 text-xs"
              >
                {course}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <motion.div 
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {filteredReviews.map((review, index) => (
              <motion.div key={`${review.name}-${index}`} variants={fadeInUp}>
                <ReviewCard {...review} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Trustpilot Widget */}
      <section className="py-8 border-t border-border/50">
        <div className="container mx-auto px-4">
          <div
            ref={trustpilotRef}
            className="trustpilot-widget"
            data-locale="en-US"
            data-template-id="56278e9abfbbba0bdcd568bc"
            data-businessunit-id="69918dfacd2640ab9bfd070d"
            data-style-height="52px"
            data-style-width="100%"
            data-token="58ae904a-6fb4-46f1-9572-30c2ad82f2c8"
          >
            <a href="https://www.trustpilot.com/review/shadowxlab.com" target="_blank" rel="noopener">Trustpilot</a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-secondary/20 border-t border-border/50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">
            Ready to Join Our Success Stories?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            Start your cybersecurity journey with SHADOWXLAB and become part of our growing community of security professionals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/curriculum">
              <Button size="lg" className="bg-primary text-primary-foreground glow-primary">
                Start Learning Today
              </Button>
            </Link>
            <Link to="/">
              <Button size="lg" variant="outline">
                Back to Home
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border/50">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} SHADOWXLAB. All rights reserved. • Empower • Illuminate • Uphold
        </div>
      </footer>
    </div>
  );
};

// Review Card Component
const ReviewCard: React.FC<Review> = ({ name, course, date, quote, avatar }) => (
  <div className="p-6 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm h-full flex flex-col hover:border-primary/30 transition-all">
    <Quote className="w-6 h-6 text-primary/30 mb-3 flex-shrink-0" />
    <p className="text-sm text-muted-foreground leading-relaxed flex-1 mb-4">
      "{quote}"
    </p>
    <div className="flex items-center gap-3 pt-4 border-t border-border/30">
      <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
        <span className="text-sm font-bold text-primary">{avatar}</span>
      </div>
      <div className="min-w-0">
        <div className="font-semibold text-sm truncate">{name}</div>
        <div className="text-xs text-muted-foreground truncate">{course}</div>
        <div className="text-xs text-primary/60">{date}</div>
      </div>
    </div>
  </div>
);

export default Reviews;
