
// ----------------------------
// 🧠 Computer Organization Quiz (116 ข้อ)
// ----------------------------

// ⚙️ ตัวแปรควบคุม
let current = 0;
let score = 0;
let userAnswers = [];

// ----------------------------
// 📋 ชุดคำถาม (ข้อ 1–30)
// ----------------------------
const questions = [
  {
    text: "ส่วนประกอบใดเชื่อมโยงระหว่าง CPU, หน่วยความจำหลัก และ I/O Modules",
    choices: ["Register", "Cache", "Bus System", "ALU"],
    answer: "C",
    explain: "Bus เป็นเส้นทางหลักในการสื่อสารข้อมูลและสัญญาณควบคุมระหว่างอุปกรณ์หลักของคอมพิวเตอร์"
  },
  {
    text: "Bus แบ่งเป็นกี่ประเภทหลักในระบบคอมพิวเตอร์",
    choices: ["2", "3", "4", "5"],
    answer: "B",
    explain: "ได้แก่ Address Bus, Data Bus และ Control Bus"
  },
  {
    text: "Address Bus ใช้สำหรับอะไร",
    choices: ["ส่งข้อมูลจริง", "ส่งสัญญาณควบคุม", "ระบุตำแหน่งหน่วยความจำ", "รับคำสั่งจากผู้ใช้"],
    answer: "C",
    explain: "Address Bus ใช้ส่งตำแหน่งหน่วยความจำแบบทางเดียวจาก CPU"
  },
  {
    text: "Data Bus เป็นบัสแบบใด",
    choices: ["ทางเดียว", "สองทาง", "ควบคุมสัญญาณ", "สำหรับ Address เท่านั้น"],
    answer: "B",
    explain: "ใช้รับส่งข้อมูลจริงได้ทั้งเข้าและออกจาก CPU"
  },
  {
    text: "Control Bus ทำหน้าที่ใด",
    choices: ["ส่งตำแหน่งหน่วยความจำ", "รับข้อมูลจาก I/O", "ส่งสัญญาณควบคุม เช่น Read/Write", "ประมวลผลคำสั่ง"],
    answer: "C",
    explain: "Control Bus ใช้ควบคุมทิศทางและลำดับการทำงานของบัสอื่น ๆ"
  },
  {
    text: "การดึงคำสั่งจากหน่วยความจำเป็นหน้าที่ของอะไร",
    choices: ["Address Bus", "Data Bus", "CPU Bus", "Interrupt Controller"],
    answer: "C",
    explain: "CPU Bus เป็นเส้นทางหลักในการดึงคำสั่งและข้อมูลจาก Memory หรือ I/O"
  },
  {
    text: "การส่งสัญญาณ Interrupt เป็นหน้าที่ของ",
    choices: ["Address Bus", "Control Bus", "Data Bus", "DMA"],
    answer: "B",
    explain: "Control Bus จะส่งสัญญาณควบคุมรวมถึงการแจ้ง Interrupt"
  },
  {
    text: "Memory Bus ใช้เชื่อมต่อระหว่างอุปกรณ์ใด",
    choices: ["CPU กับ I/O", "CPU กับ Memory", "Memory กับ Cache", "CPU กับ DMA"],
    answer: "B",
    explain: "Memory Bus ใช้ถ่ายโอนคำสั่งและข้อมูลระหว่าง CPU และหน่วยความจำหลัก"
  },
  {
    text: "สัญญาณ “Read” บน Memory Bus หมายถึง",
    choices: ["Memory เขียนข้อมูลไปยัง CPU", "CPU ขออ่านข้อมูลจาก Memory", "I/O อ่านข้อมูลจาก CPU", "CPU สั่งให้เขียนข้อมูล"],
    answer: "B",
    explain: "Read คือการอ่านข้อมูลจากหน่วยความจำเข้าสู่ CPU"
  },
  {
    text: "การโอนข้อมูลระหว่าง CPU กับอุปกรณ์ I/O ใช้บัสใด",
    choices: ["Memory Bus", "System Bus", "I/O Bus", "Control Bus"],
    answer: "C",
    explain: "I/O Bus ใช้สำหรับสื่อสารกับอุปกรณ์ภายนอก เช่น คีย์บอร์ด จอภาพ"
  },
  {
    text: "หน่วยใดทำหน้าที่เป็นตัวกลางระหว่าง CPU–Memory และอุปกรณ์ I/O",
    choices: ["Controller", "I/O Module", "Register", "DMA"],
    answer: "B",
    explain: "I/O Module ช่วยจัดการข้อมูลและสถานะของอุปกรณ์ I/O"
  },
  {
    text: "Memory-Mapped I/O หมายถึงอะไร",
    choices: [
      "พอร์ต I/O แยกจากหน่วยความจำ",
      "พอร์ตถูกกำหนด Address เหมือนหน่วยความจำ",
      "ใช้เฉพาะคำสั่ง IN/OUT",
      "ใช้ DMA แทน CPU"
    ],
    answer: "B",
    explain: "Memory-Mapped I/O ใช้ Address Space ร่วมกับ Memory"
  },
  {
    text: "I/O แบบ Isolated I/O ใช้วิธีใดในการติดต่อ",
    choices: ["ใช้คำสั่ง IN/OUT", "ใช้คำสั่ง ADD/SUB", "ใช้ Address ร่วมกับ Memory", "ใช้ DMA โดยตรง"],
    answer: "A",
    explain: "Isolated I/O แยกพื้นที่ Address ของอุปกรณ์ออกจากหน่วยความจำ"
  },
  {
    text: "การโอนย้ายข้อมูลแบบ Programmed I/O มีข้อเสียคือ",
    choices: [
      "CPU ทำงานเร็วเกินไป",
      "ใช้หน่วยความจำมาก",
      "CPU ต้องตรวจสอบสถานะอุปกรณ์เอง",
      "ไม่รองรับ Interrupt"
    ],
    answer: "C",
    explain: "ต้องใช้การ Polling ทำให้เสียเวลาการทำงานของ CPU"
  },
  {
    text: "Interrupt Driven I/O ดีกว่า Programmed I/O เพราะ",
    choices: [
      "ลดการใช้หน่วยความจำ",
      "อุปกรณ์ส่งสัญญาณแจ้ง CPU เอง",
      "ไม่ต้องใช้ Bus",
      "ทำงานโดยไม่ใช้ CPU"
    ],
    answer: "B",
    explain: "ช่วยลดการตรวจสอบซ้ำ ๆ โดย CPU"
  },
  {
    text: "Interrupt Controller ทำหน้าที่ใด",
    choices: [
      "ดึงคำสั่งจาก Memory",
      "ควบคุม Bus",
      "รวมสัญญาณ Interrupt และจัดลำดับความสำคัญ",
      "แปลง Address"
    ],
    answer: "C",
    explain: "Interrupt Controller จะส่งสัญญาณต่อไปยัง CPU ตามลำดับความสำคัญ"
  },
  {
    text: "Nonmaskable Interrupt (NMI) มีลักษณะใด",
    choices: [
      "CPU ปิดได้",
      "ความสำคัญต่ำสุด",
      "ไม่สามารถละเว้นได้",
      "เกิดจากซอฟต์แวร์เท่านั้น"
    ],
    answer: "C",
    explain: "NMI ใช้สำหรับเหตุการณ์สำคัญเช่นความเสียหายของระบบ"
  },
  {
    text: "Software Interrupt เกิดจากอะไร",
    choices: [
      "การเขียนข้อมูลผิดตำแหน่ง",
      "สัญญาณจากอุปกรณ์ภายนอก",
      "คำสั่งหรือข้อผิดพลาดในโปรแกรม",
      "การเข้าถึงหน่วยความจำเกินขอบเขต"
    ],
    answer: "C",
    explain: "ตัวอย่างเช่นการหารด้วยศูนย์ (Divide by zero)"
  },
  {
    text: "Vectored Interrupt มีข้อดีอย่างไร",
    choices: [
      "ใช้ตำแหน่ง ISR เดียวกัน",
      "CPU ต้องค้นหาตำแหน่ง ISR",
      "แต่ละอุปกรณ์มีตำแหน่ง ISR เฉพาะ",
      "ไม่มีการลำดับความสำคัญ"
    ],
    answer: "C",
    explain: "ทำให้ CPU เข้าถึงโปรแกรมบริการได้รวดเร็วกว่าแบบ Non-vectored"
  },
  {
    text: "DMA (Direct Memory Access) มีประโยชน์อย่างไร",
    choices: [
      "ทำให้ CPU เร็วขึ้น",
      "ช่วยให้ I/O โอนข้อมูลกับ Memory โดยตรง",
      "ใช้สำหรับคำนวณเชิงตรรกะ",
      "ลดขนาดของ Bus"
    ],
    answer: "B",
    explain: "ลดภาระ CPU และเพิ่มความเร็วระบบโดยรวม"
  },
  {
    text: "เมื่อ DMA เสร็จสิ้นการโอนข้อมูล จะเกิดอะไรขึ้น",
    choices: ["CPU หยุดทำงาน", "ส่ง Interrupt แจ้ง CPU", "ล้างหน่วยความจำทั้งหมด", "เริ่มคำนวณใหม่"],
    answer: "B",
    explain: "DMA ส่งสัญญาณแจ้ง CPU เพื่อให้ทราบว่าการโอนข้อมูลเสร็จสิ้น"
  },
  {
    text: "หน่วยใน CPU ที่ทำการคำนวณทางคณิตศาสตร์คืออะไร",
    choices: ["CU", "ALU", "Register", "Cache"],
    answer: "B",
    explain: "ALU คือ Arithmetic and Logic Unit"
  },
  {
    text: "Control Unit มีหน้าที่หลักคืออะไร",
    choices: ["เก็บข้อมูล", "ประมวลผลคำสั่ง", "ควบคุมการทำงานของ CPU", "เก็บผลลัพธ์"],
    answer: "C",
    explain: "CU เป็นหน่วยควบคุมการทำงานของ ALU และหน่วยอื่น ๆ"
  },
  {
    text: "Register ใช้เก็บข้อมูลแบบใด",
    choices: ["ระยะยาว", "ชั่วคราวภายใน CPU", "ในหน่วยความจำรอง", "ในฮาร์ดดิสก์"],
    answer: "B",
    explain: "Register เป็นหน่วยความจำความเร็วสูงภายใน CPU"
  },
  {
    text: "Flag Z หมายถึงอะไร",
    choices: ["ผลลัพธ์เป็นศูนย์", "ผลลัพธ์ติดลบ", "เกิดการทดบิต", "ผลบวกเกินขนาด"],
    answer: "A",
    explain: "Zero Flag (Z) จะถูกตั้งค่าเมื่อผลลัพธ์เท่ากับศูนย์"
  },
  {
    text: "Sign-Magnitude ใช้แทนจำนวนบวกและลบอย่างไร",
    choices: [
      "บิตขวาสุดเป็นเครื่องหมาย",
      "บิตซ้ายสุดเป็นเครื่องหมาย",
      "ใช้สองบิตแทนเครื่องหมาย",
      "ไม่มีบิตเครื่องหมาย"
    ],
    answer: "B",
    explain: "บิตซ้ายสุด 0 = บวก, 1 = ลบ"
  },
  {
    text: "1’s Complement คืออะไร",
    choices: [
      "การกลับบิตทุกตำแหน่ง",
      "การบวกหนึ่งเข้ากับบิตล่างสุด",
      "การลบโดยตรง",
      "การกลับค่าผลลัพธ์"
    ],
    answer: "A",
    explain: "ใช้แทนค่าลบโดยการกลับบิตทั้งหมด (0↔1)"
  },
  {
    text: "2’s Complement คืออะไร",
    choices: [
      "การกลับบิตทุกบิตแล้วบวกหนึ่ง",
      "การกลับเฉพาะบิตซ้ายสุด",
      "การแปลงฐานเลข",
      "การใช้ค่าจริงแทนค่าเสมือน"
    ],
    answer: "A",
    explain: "2’s Complement นิยมใช้ใน CPU เพื่อแทนค่าลบ"
  },
  {
    text: "Half-Adder ใช้ทำอะไร",
    choices: ["คูณ", "บวกเลข 1 บิต", "ลบเลข 2 บิต", "หาร"],
    answer: "B",
    explain: "Half-Adder ใช้บวกเลข 1 บิต ได้ผลลัพธ์และค่า Carry"
  }
];
// ----------------------------
// 📋 ชุดคำถาม (ข้อ 31–60)
// ----------------------------
questions.push(
  {
    text: "Full-Adder แตกต่างจาก Half-Adder อย่างไร",
    choices: [
      "มี Carry Input เพิ่มเข้ามา",
      "สามารถบวกได้หลายบิตพร้อมกัน",
      "ทำงานได้เร็วกว่าเสมอ",
      "ไม่มี Output Carry"
    ],
    answer: "A",
    explain: "Full-Adder มีอินพุต Carry จากการบวกก่อนหน้าในขณะที่ Half-Adder ไม่มี"
  },
  {
    text: "หลักการคูณเลขฐานสองใช้วิธีใด",
    choices: [
      "Add-Sub",
      "Shift-and-Add",
      "Booth Algorithm",
      "Divide-by-Two"
    ],
    answer: "B",
    explain: "คูณแต่ละบิตของตัวคูณกับตัวตั้งแล้วเลื่อนบิตก่อนบวกผลรวม"
  },
  {
    text: "การคูณแบบ Booth Algorithm มีจุดเด่นอย่างไร",
    choices: [
      "ลดจำนวนรอบคูณโดยตรวจคู่บิต",
      "ใช้เฉพาะเลขบวก",
      "ทำงานเฉพาะกับ Floating Point",
      "ใช้เฉพาะหน่วย ALU"
    ],
    answer: "A",
    explain: "Booth Algorithm ตรวจคู่บิตเพื่อลดจำนวนรอบคูณ เหมาะกับเลขติดลบ"
  },
  {
    text: "Sign Extension คืออะไร",
    choices: [
      "การเพิ่มบิตซ้ายสุดให้คงเครื่องหมายเดิม",
      "การขยายขวาเพื่อเก็บค่ามากขึ้น",
      "การสลับบิตทั้งหมด",
      "การแปลงค่าเป็นบวก"
    ],
    answer: "A",
    explain: "Sign Extension ขยายบิตเครื่องหมายออกทางซ้ายให้ค่าคงเดิม"
  },
  {
    text: "กระบวนการหารเลขฐานสองของ Hardware ใช้หลักใด",
    choices: [
      "Add and Shift",
      "Subtract and Shift",
      "Divide and Multiply",
      "XOR Logic"
    ],
    answer: "B",
    explain: "การหารแบบ Restoring Division ใช้วิธี Subtract and Shift"
  },
  {
    text: "Remainder Register ใช้ทำอะไรในวงจรหาร",
    choices: [
      "เก็บผลลัพธ์สุดท้าย",
      "เก็บเศษจากการหาร",
      "เก็บตัวหาร",
      "เก็บจำนวนเต็มก่อนหาร"
    ],
    answer: "B",
    explain: "Remainder Register เก็บเศษที่เหลือจากการหารแต่ละรอบ"
  },
  {
    text: "มาตรฐาน IEEE 754 ใช้แทนค่าแบบใด",
    choices: [
      "จำนวนเต็ม",
      "เลขจริงแบบ Floating Point",
      "ตัวอักษร ASCII",
      "ค่าตรรกะ Boolean"
    ],
    answer: "B",
    explain: "IEEE 754 เป็นมาตรฐานสำหรับการแทนค่าทศนิยมแบบ Floating Point"
  },
  {
    text: "ส่วนประกอบของ Floating Point มีอะไรบ้าง",
    choices: [
      "Mantissa, Sign, Exponent",
      "Control, Register, Flag",
      "Bus, Memory, I/O",
      "Fraction, Address, Data"
    ],
    answer: "A",
    explain: "เป็นสามส่วนหลักของการแทนเลขจริงใน IEEE 754"
  },
  {
    text: "ขนาดของ Single Precision เท่ากับกี่บิต",
    choices: ["8", "16", "32", "64"],
    answer: "C",
    explain: "Single Precision ใช้ 32 บิต (S1, E8, M23)"
  },
  {
    text: "Double Precision ใช้กี่บิตในการแทนค่า",
    choices: ["16", "32", "48", "64"],
    answer: "D",
    explain: "Double Precision ใช้ 64 บิต (S1, E11, M52)"
  },
  {
    text: "ค่า Bias ของ Exponent ใน Single Precision คือเท่าใด",
    choices: ["63", "127", "1023", "2047"],
    answer: "B",
    explain: "Bias = 127 ใช้เพื่อเลื่อนช่วงค่าลบไปเป็นบวก"
  },
  {
    text: "ค่า Bias ของ Exponent ใน Double Precision คือเท่าใด",
    choices: ["127", "255", "1023", "2048"],
    answer: "C",
    explain: "ค่า Bias = 1023 ตามมาตรฐาน IEEE 754 Double Precision"
  },
  {
    text: "ส่วน Mantissa ทำหน้าที่ใด",
    choices: [
      "เก็บส่วนทศนิยมของค่าเลขจริง",
      "บอกเครื่องหมาย",
      "เก็บค่ากำลัง",
      "เก็บตำแหน่งหน่วยความจำ"
    ],
    answer: "A",
    explain: "Mantissa คือส่วนทศนิยมของค่าเลขจริงในรูป Normalized"
  },
  {
    text: "Overflow Flag ใช้บ่งบอกเหตุการณ์ใด",
    choices: [
      "ผลลัพธ์เท่ากับศูนย์",
      "ผลลัพธ์เกินขนาดบิตที่กำหนด",
      "ค่าลบกลายเป็นบวก",
      "ไม่มีการ Carry"
    ],
    answer: "B",
    explain: "Overflow ตรวจจับการเกินขอบเขตของผลคำนวณ"
  },
  {
    text: "Carry Flag แสดงว่ามีอะไรเกิดขึ้น",
    choices: [
      "เกิดการทดบิตจากการบวก",
      "ผลลัพธ์เท่ากับศูนย์",
      "การหารลงตัว",
      "เกิด Overflow"
    ],
    answer: "A",
    explain: "Carry Flag ตรวจการทดบิตเกินจากบิตสุดท้ายในการบวกฐานสอง"
  },
  {
    text: "การคูณเลขมีเครื่องหมายใช้เทคนิคใด",
    choices: [
      "Booth’s Algorithm",
      "Sign Extension",
      "Add-Only",
      "Logical AND"
    ],
    answer: "A",
    explain: "Booth Algorithm ใช้ 2’s Complement เพื่อคูณเลขมีเครื่องหมายได้"
  },
  {
    text: "Unsigned 8 บิตสามารถเก็บค่ามากสุดเท่าใด",
    choices: ["127", "255", "256", "512"],
    answer: "B",
    explain: "Unsigned 8-bit เก็บได้สูงสุด 255 (2⁸−1)"
  },
  {
    text: "หน่วยความจำมีหน้าที่หลักคืออะไร",
    choices: [
      "เก็บคำสั่งและข้อมูลให้ CPU ใช้งาน",
      "ประมวลผลคำสั่ง",
      "แปลงสัญญาณข้อมูล",
      "ควบคุมการสื่อสาร"
    ],
    answer: "A",
    explain: "Memory Unit ทำหน้าที่เก็บคำสั่งและข้อมูลสำหรับ CPU"
  },
  {
    text: "หน่วยความจำหลักมีลำดับชั้นใดที่เร็วที่สุด",
    choices: ["Cache", "RAM", "Register", "ROM"],
    answer: "C",
    explain: "Register เป็นหน่วยความจำเร็วที่สุดภายใน CPU"
  },
  {
    text: "SRAM ใช้เก็บข้อมูลด้วยอะไร",
    choices: [
      "ตัวเก็บประจุ (Capacitor)",
      "ทรานซิสเตอร์แบบ Flip-Flop",
      "EEPROM",
      "Flash Cell"
    ],
    answer: "B",
    explain: "SRAM ใช้ทรานซิสเตอร์แบบ Flip-Flop ไม่ต้องรีเฟรชข้อมูล"
  },
  {
    text: "DRAM แตกต่างจาก SRAM อย่างไร",
    choices: [
      "ต้องรีเฟรชเป็นระยะ",
      "ใช้ Flip-Flop เก็บข้อมูล",
      "มีความเร็วสูงกว่าแต่แพงกว่า",
      "ใช้ใน Register"
    ],
    answer: "A",
    explain: "DRAM ใช้ Capacitor ต้องรีเฟรชข้อมูลเป็นระยะ"
  },
  {
    text: "DDR SDRAM ต่างจาก SDRAM อย่างไร",
    choices: [
      "ทำงานที่ขาขึ้นของสัญญาณนาฬิกาเท่านั้น",
      "ส่งข้อมูลได้ทั้งขาขึ้นและขาลงของสัญญาณนาฬิกา",
      "ช้ากว่า SDRAM",
      "ใช้พลังงานมากกว่า"
    ],
    answer: "B",
    explain: "Double Data Rate (DDR) ส่งข้อมูลได้ 2 เท่าของ SDRAM"
  },
  {
    text: "DIMM มีความกว้างของบัสข้อมูลเท่าไร",
    choices: ["16-bit", "32-bit", "64-bit", "128-bit"],
    answer: "C",
    explain: "DIMM มีบัสข้อมูล 64 บิตแทน SIMM รุ่นเก่าที่มีเพียง 32 บิต"
  },
  {
    text: "Cache Memory มีหน้าที่หลักคืออะไร",
    choices: [
      "เก็บข้อมูลถาวร",
      "เพิ่มความเร็วการเข้าถึงข้อมูลของ CPU",
      "เก็บข้อมูลจาก ROM",
      "สื่อสารกับอุปกรณ์ I/O"
    ],
    answer: "B",
    explain: "Cache เก็บข้อมูลที่ CPU ใช้งานบ่อย เพื่อเรียกใช้งานได้เร็วขึ้น"
  },
  {
    text: "Cache Hit หมายถึงอะไร",
    choices: [
      "พบข้อมูลใน Cache",
      "ไม่พบข้อมูลใน Cache",
      "ข้อมูลใน Cache ถูกแทนที่",
      "Cache เต็ม"
    ],
    answer: "A",
    explain: "Cache Hit หมายถึง CPU พบข้อมูลที่ต้องการใน Cache"
  },
  {
    text: "Cache Miss หมายถึงอะไร",
    choices: [
      "พบข้อมูลใน Cache",
      "ดึงข้อมูลจาก RAM เพราะไม่มีใน Cache",
      "Cache เต็ม",
      "ข้อมูลหาย"
    ],
    answer: "B",
    explain: "Cache Miss เกิดเมื่อข้อมูลไม่อยู่ใน Cache ต้องอ่านจาก RAM"
  },
  {
    text: "Direct Mapping คืออะไร",
    choices: [
      "บล็อกข้อมูลจาก Main Memory วางในตำแหน่งเดียวกันของ Cache",
      "วางข้อมูลได้ทุกตำแหน่งใน Cache",
      "สุ่มตำแหน่งเก็บข้อมูล",
      "แทนข้อมูลที่ใช้บ่อย"
    ],
    answer: "A",
    explain: "Direct Mapping แมปตำแหน่งตรงระหว่าง Memory กับ Cache"
  }
);
// ----------------------------
// 📋 ชุดคำถาม (ข้อ 61–90)
// ----------------------------
questions.push(
  {
    text: "หน่วยความจำแบบใดที่ต้องอ่านตามลำดับเท่านั้น (Sequential Access)",
    choices: ["HDD", "Magnetic Tape", "RAM", "Cache"],
    answer: "B",
    explain: "Magnetic Tape ต้องอ่านข้อมูลตามลำดับจากต้นถึงปลาย"
  },
  {
    text: "หน่วยความจำแบบ Random Access คืออะไร",
    choices: [
      "ต้องอ่านข้อมูลตามลำดับ",
      "เข้าถึงตำแหน่งใดก็ได้ทันที",
      "ใช้กับ Optical Disk เท่านั้น",
      "ใช้ในอุปกรณ์ I/O เท่านั้น"
    ],
    answer: "B",
    explain: "RAM เป็นหน่วยความจำแบบ Random Access เข้าถึงตำแหน่งใดก็ได้โดยตรง"
  },
  {
    text: "หน่วยความจำแบบ Associative Access ใช้ในหน่วยใด",
    choices: ["ROM", "Cache", "Flash", "Register"],
    answer: "B",
    explain: "Cache ใช้วิธีค้นหาข้อมูลจากเนื้อหาแทนตำแหน่ง (Content Addressable)"
  },
  {
    text: "ROM ใช้เก็บอะไร",
    choices: ["โปรแกรมถาวร เช่น BIOS", "ข้อมูลชั่วคราว", "ผลลัพธ์จาก CPU", "ไฟล์จาก HDD"],
    answer: "A",
    explain: "ROM เก็บโปรแกรมเริ่มต้นถาวร เช่น BIOS"
  },
  {
    text: "Flash Memory เป็นหน่วยความจำชนิดใด",
    choices: ["DRAM", "EEPROM", "Magnetic", "Optical"],
    answer: "B",
    explain: "Flash Memory เป็นชนิดของ EEPROM เขียนและลบด้วยไฟฟ้าได้"
  },
  {
    text: "ข้อมูลใน RAM จะเป็นอย่างไรเมื่อปิดเครื่อง",
    choices: [
      "ถูกเก็บไว้ถาวร",
      "ถูกลบหายทั้งหมด",
      "แปลงเป็น ROM",
      "ย้ายไป HDD"
    ],
    answer: "B",
    explain: "RAM เป็นหน่วยความจำแบบ Volatile ข้อมูลหายเมื่อไม่มีไฟเลี้ยง"
  },
  {
    text: "DDR4 ใช้แรงดันไฟเท่าใด",
    choices: ["1.2V", "2.5V", "3.3V", "5V"],
    answer: "A",
    explain: "DDR4 ใช้ไฟต่ำเพียง 1.2V เพื่อประหยัดพลังงาน"
  },
  {
    text: "NVDIMM มีจุดเด่นคืออะไร",
    choices: [
      "รวมความเร็วของ RAM กับความถาวรของ Flash",
      "ใช้พลังงานน้อยกว่า DRAM",
      "เป็นหน่วยเก็บข้อมูลระยะยาว",
      "ทำงานช้ากว่า SRAM"
    ],
    answer: "A",
    explain: "NVDIMM รวมความเร็วของ RAM กับความคงทนของ Flash ทำให้ไม่สูญข้อมูลเมื่อปิดเครื่อง"
  },
  {
    text: "หน่วยความจำแบบ Optical Memory ตัวอย่างคืออะไร",
    choices: ["Flash", "CD/DVD", "HDD", "Cache"],
    answer: "B",
    explain: "CD/DVD ใช้เลเซอร์ในการอ่านและเขียนข้อมูล"
  },
  {
    text: "Magnetic Tape เหมาะสำหรับงานใด",
    choices: [
      "เก็บข้อมูลสำรองจำนวนมาก",
      "ใช้เป็น Cache",
      "เก็บ BIOS",
      "ทำงานเป็น Main Memory"
    ],
    answer: "A",
    explain: "เทปแม่เหล็กใช้เก็บข้อมูลสำรองจำนวนมาก ราคาถูกแต่เข้าถึงช้า"
  },
  {
    text: "HDD ใช้หลักการเก็บข้อมูลแบบใด",
    choices: ["สนามแม่เหล็ก", "ไฟฟ้า", "แสงเลเซอร์", "ความร้อน"],
    answer: "A",
    explain: "HDD ใช้สนามแม่เหล็กในการเก็บข้อมูลบนจานหมุน"
  },
  {
    text: "หัวอ่าน/เขียนของ HDD ทำหน้าที่ใด",
    choices: [
      "เปลี่ยนและตรวจวัดสนามแม่เหล็กของจุดบนจาน",
      "จ่ายไฟให้จานหมุน",
      "แปลงสัญญาณเป็นเสียง",
      "รีเฟรชข้อมูลอัตโนมัติ"
    ],
    answer: "A",
    explain: "หัวอ่านเขียนตรวจวัดทิศทางสนามแม่เหล็กเพื่ออ่านหรือบันทึกข้อมูล"
  },
  {
    text: "Cache Memory มีประโยชน์หลักคืออะไร",
    choices: [
      "เพิ่มความเร็วในการเข้าถึงข้อมูลของ CPU",
      "เก็บข้อมูลถาวร",
      "ลดขนาดหน่วยความจำหลัก",
      "ทำหน้าที่เป็น ROM"
    ],
    answer: "A",
    explain: "Cache เก็บข้อมูลที่ CPU ใช้บ่อย เพื่อเข้าถึงได้เร็วขึ้น"
  },
  {
    text: "Associative Mapping แตกต่างจาก Direct Mapping อย่างไร",
    choices: [
      "เก็บข้อมูลในตำแหน่งใดก็ได้ของ Cache",
      "ใช้ตำแหน่งคงที่เสมอ",
      "ใช้เพียงหนึ่งบล็อก",
      "แทนข้อมูลใหม่ทุกครั้ง"
    ],
    answer: "A",
    explain: "Associative Mapping สามารถวางข้อมูลในตำแหน่งใดก็ได้ใน Cache"
  },
  {
    text: "Set-Associative Mapping คืออะไร",
    choices: [
      "ผสมระหว่าง Direct และ Associative Mapping",
      "เก็บข้อมูลใน ROM",
      "ใช้เซตเดียวเท่านั้น",
      "เขียนทับข้อมูลทุกครั้ง"
    ],
    answer: "A",
    explain: "Set-Associative Mapping แบ่ง Cache เป็นหลายเซต แต่ละเซตเก็บหลายบล็อกได้"
  },
  {
    text: "นโยบายการแทนที่แบบ LRU คืออะไร",
    choices: [
      "แทนที่ข้อมูลที่ใช้น้อยที่สุด",
      "แทนที่ข้อมูลที่ไม่ถูกใช้นานที่สุด",
      "แทนที่ข้อมูลใหม่ล่าสุด",
      "แทนที่แบบสุ่ม"
    ],
    answer: "B",
    explain: "LRU = Least Recently Used แทนข้อมูลที่ไม่ถูกใช้นานที่สุด"
  },
  {
    text: "Write-Through Policy คืออะไร",
    choices: [
      "เขียนข้อมูลเฉพาะใน Cache",
      "เขียนลงทั้ง Cache และ Main Memory พร้อมกัน",
      "เขียนเฉพาะใน Main Memory",
      "เขียนแบบสุ่ม"
    ],
    answer: "B",
    explain: "Write-Through เขียนข้อมูลลงทั้ง Cache และ Main Memory พร้อมกัน"
  },
  {
    text: "Virtual Memory คืออะไร",
    choices: [
      "หน่วยความจำจริงบน CPU",
      "พื้นที่บางส่วนของ Disk ที่ใช้แทน RAM",
      "เพิ่มขนาด Cache",
      "เก็บข้อมูลถาวร"
    ],
    answer: "B",
    explain: "Virtual Memory ใช้พื้นที่บางส่วนของ Disk มาจำลองเป็น RAM เสมือน"
  },
  {
    text: "Page Fault คืออะไร",
    choices: [
      "เพจที่ไม่อยู่ใน RAM ต้องโหลดจาก Disk",
      "ข้อมูลใน Cache หาย",
      "CPU หยุดทำงาน",
      "การเข้าถึง Disk โดยตรง"
    ],
    answer: "A",
    explain: "Page Fault เกิดเมื่อเพจที่ต้องใช้ไม่อยู่ในหน่วยความจำหลัก"
  },
  {
    text: "หน่วยที่ใช้แปลง Virtual Address เป็น Physical Address คืออะไร",
    choices: ["ALU", "CU", "MMU", "DMA"],
    answer: "C",
    explain: "MMU = Memory Management Unit แปลง Virtual Address เป็น Physical Address"
  },
  {
    text: "อัลกอริทึมการแทนหน้าเพจแบบดีที่สุดในทางทฤษฎีคืออะไร",
    choices: ["FIFO", "LRU", "OPT", "Random"],
    answer: "C",
    explain: "OPT หรือ Optimal Replacement เลือกเพจที่ไม่ถูกใช้นานที่สุดในอนาคต"
  },
  {
    text: "FIFO Page Replacement คืออะไร",
    choices: [
      "แทนที่เพจที่เข้ามาก่อนสุดออกก่อน",
      "แทนที่เพจที่เข้ามาทีหลัง",
      "แทนที่เพจแบบสุ่ม",
      "แทนที่เพจที่ใหญ่ที่สุด"
    ],
    answer: "A",
    explain: "FIFO = First In First Out แทนที่เพจที่เก่าที่สุดก่อน"
  },
  {
    text: "LRU Page Replacement คืออะไร",
    choices: [
      "แทนที่เพจที่ไม่ถูกใช้นานที่สุด",
      "แทนที่เพจใหม่สุด",
      "แทนที่แบบสุ่ม",
      "แทนที่เพจขนาดเล็กสุด"
    ],
    answer: "A",
    explain: "LRU ใช้ข้อมูลการใช้งานล่าสุดในการตัดสินใจแทนเพจ"
  },
  {
    text: "Pipeline Processing เพิ่มอะไรในระบบคอมพิวเตอร์",
    choices: ["Throughput", "Latency", "Cache", "Bus"],
    answer: "A",
    explain: "Pipeline ช่วยเพิ่ม Throughput โดยทำหลายคำสั่งพร้อมกัน"
  },
  {
    text: "Linear Pipeline มีลักษณะอย่างไร",
    choices: ["ทำงานต่อเนื่องในทิศทางเดียว", "มี Feedback Loop", "ทำงานแบบขนาน", "หยุดรอข้อมูล"],
    answer: "A",
    explain: "Linear Pipeline ทำงานต่อเนื่องจากต้นจนจบเหมือนสายการผลิต"
  }
);

// ----------------------------
// 📋 ชุดคำถาม (ข้อ 91–116)
// ----------------------------
questions.push(
  {
    text: "CPU แบบ RISC มีลักษณะใด",
    choices: [
      "มีคำสั่งซับซ้อนมาก",
      "ใช้คำสั่งสั้น ขนาดเท่ากัน และทำงานเร็ว",
      "มีไมโครโค้ดควบคุมการทำงาน",
      "เหมาะกับงานซอฟต์แวร์ขนาดใหญ่"
    ],
    answer: "B",
    explain: "RISC (Reduced Instruction Set Computer) ใช้คำสั่งขนาดเท่ากัน ทำงานได้เร็ว"
  },
  {
    text: "CISC แตกต่างจาก RISC อย่างไร",
    choices: [
      "คำสั่งซับซ้อนมากกว่า",
      "มีจำนวนรีจิสเตอร์มากกว่า",
      "ใช้เวลาเท่ากันทุกคำสั่ง",
      "ไม่มีไมโครโค้ด"
    ],
    answer: "A",
    explain: "CISC (Complex Instruction Set Computer) มีคำสั่งซับซ้อนและหลายรอบสัญญาณนาฬิกา"
  },
  {
    text: "Pipeline Stage แรกสุดคือขั้นตอนใด",
    choices: ["Decode", "Fetch", "Execute", "Write Back"],
    answer: "B",
    explain: "Fetch เป็นขั้นตอนแรกในการดึงคำสั่งจากหน่วยความจำ"
  },
  {
    text: "หน่วยควบคุมใน CPU มีหน้าที่อะไร",
    choices: [
      "บวกเลข",
      "เก็บข้อมูล",
      "กำหนดลำดับการทำงานของคำสั่ง",
      "ตรวจจับข้อผิดพลาด"
    ],
    answer: "C",
    explain: "Control Unit ควบคุมลำดับการทำงานของ CPU ทั้งหมด"
  },
  {
    text: "Hazard ชนิดใดที่เกิดจากการ Branch",
    choices: ["Structural", "Data", "Control", "Resource"],
    answer: "C",
    explain: "Control Hazard เกิดจากการเปลี่ยนทิศทางการทำงานของคำสั่ง Branch"
  },
  {
    text: "หน่วยใดใช้แปลง Virtual Address เป็น Physical Address",
    choices: ["CU", "MMU", "DMA", "ALU"],
    answer: "B",
    explain: "MMU ทำหน้าที่แปลงที่อยู่เสมือนให้เป็นที่อยู่จริงในหน่วยความจำ"
  },
  {
    text: "DMA ช่วยให้ระบบทำงานดีขึ้นอย่างไร",
    choices: [
      "ลดภาระ CPU ในการถ่ายโอนข้อมูล",
      "ทำให้ Cache ใหญ่ขึ้น",
      "เพิ่มขนาดของ ROM",
      "ลดจำนวนคำสั่งในโปรแกรม"
    ],
    answer: "A",
    explain: "DMA สามารถถ่ายโอนข้อมูลระหว่าง I/O และ Memory ได้โดยไม่ต้องผ่าน CPU"
  },
  {
    text: "หน่วยความจำใดเร็วที่สุดในลำดับ Hierarchy",
    choices: ["Cache", "RAM", "Register", "SSD"],
    answer: "C",
    explain: "Register อยู่ใน CPU เข้าถึงได้เร็วที่สุด"
  },
  {
    text: "Cache Miss หมายถึงอะไร",
    choices: [
      "พบข้อมูลใน Cache",
      "ไม่พบข้อมูลใน Cache ต้องดึงจาก RAM",
      "Cache เต็ม",
      "ข้อมูลเสียหาย"
    ],
    answer: "B",
    explain: "Cache Miss เกิดเมื่อไม่พบข้อมูลใน Cache และต้องโหลดจากหน่วยความจำหลัก"
  },
  {
    text: "นโยบายการเขียนแบบ Write-Back คืออะไร",
    choices: [
      "เขียนข้อมูลลงทั้ง Cache และ Memory พร้อมกัน",
      "เขียนเฉพาะ Cache แล้วอัปเดต Memory เมื่อจำเป็น",
      "เขียนเฉพาะใน Memory",
      "ไม่เขียนข้อมูลกลับเลย"
    ],
    answer: "B",
    explain: "Write-Back จะอัปเดตข้อมูลใน Main Memory เฉพาะเมื่อมีการแทนบล็อกใน Cache"
  },
  {
    text: "Virtual Memory ใช้แนวคิดใด",
    choices: [
      "แบ่งหน่วยความจำออกเป็นเพจ",
      "ใช้ Flash Memory ทั้งหมด",
      "เขียนข้อมูลซ้ำใน Cache",
      "ทำงานโดยไม่ใช้ RAM"
    ],
    answer: "A",
    explain: "Virtual Memory ใช้การแบ่งหน่วยความจำเป็นเพจเพื่อบริหารพื้นที่"
  },
  {
    text: "Page Fault หมายถึงอะไร",
    choices: [
      "เพจที่ต้องการไม่อยู่ใน RAM ต้องโหลดจาก Disk",
      "เพจใน Cache หาย",
      "CPU หยุดทำงาน",
      "หน่วยความจำเต็ม"
    ],
    answer: "A",
    explain: "Page Fault เกิดเมื่อเพจที่ต้องการไม่อยู่ในหน่วยความจำหลัก"
  },
  {
    text: "เทคนิค Forwarding แก้ปัญหาอะไร",
    choices: [
      "Data Hazard",
      "Control Hazard",
      "Structural Hazard",
      "Pipeline Flush"
    ],
    answer: "A",
    explain: "Forwarding ใช้ส่งผลลัพธ์จากขั้นตอนก่อนหน้าให้ขั้นตอนถัดไปทันที"
  },
  {
    text: "Branch Prediction มีจุดประสงค์ใด",
    choices: [
      "เพิ่มความเร็ว Pipeline โดยคาดเดาทิศทาง Branch",
      "ลดพลังงาน",
      "เพิ่มจำนวนคำสั่ง",
      "ลดขนาดของ Cache"
    ],
    answer: "A",
    explain: "Branch Prediction เดาทิศทางของคำสั่ง Jump เพื่อลดการหน่วง Pipeline"
  },
  {
    text: "Structural Hazard คืออะไร",
    choices: [
      "หลายคำสั่งแย่งใช้ Hardware เดียวกัน",
      "คำสั่งต้องรอข้อมูล",
      "Branch ผิดพลาด",
      "Cache เต็ม"
    ],
    answer: "A",
    explain: "Structural Hazard เกิดเมื่อหลายคำสั่งต้องใช้ Hardware ชุดเดียวกันในเวลาเดียวกัน"
  },
  {
    text: "หน่วย Arithmetic Logic Unit (ALU) ทำหน้าที่อะไร",
    choices: ["เก็บข้อมูล", "คำนวณทางคณิตศาสตร์และตรรกะ", "ควบคุมสัญญาณ", "แปลคำสั่ง"],
    answer: "B",
    explain: "ALU ใช้ดำเนินการทางคณิตศาสตร์และตรรกะภายใน CPU"
  },
  {
    text: "Control Unit (CU) ทำหน้าที่อะไร",
    choices: ["ควบคุมการทำงานของ CPU", "เก็บข้อมูลชั่วคราว", "ทำการบวกเลข", "ควบคุม Bus"],
    answer: "A",
    explain: "CU ควบคุมการทำงานของหน่วยต่าง ๆ ภายใน CPU"
  },
  {
    text: "Hazard ชนิดใดที่เกิดจากการรอข้อมูลจากคำสั่งก่อนหน้า",
    choices: ["Structural", "Data", "Control", "Resource"],
    answer: "B",
    explain: "Data Hazard เกิดเมื่อคำสั่งต้องรอผลลัพธ์ของคำสั่งก่อนหน้า"
  },
  {
    text: "DMA (Direct Memory Access) ทำงานอย่างไร",
    choices: [
      "ให้ I/O ติดต่อกับ Memory โดยตรงไม่ผ่าน CPU",
      "ให้ CPU ถ่ายข้อมูลเอง",
      "ทำงานเฉพาะกับ ROM",
      "เพิ่มความเร็วของ ALU"
    ],
    answer: "A",
    explain: "DMA ช่วยลดภาระ CPU โดยให้ I/O โอนข้อมูลกับ Memory ได้โดยตรง"
  },
  {
    text: "ใน Pipeline ขั้นตอนสุดท้ายคืออะไร",
    choices: ["Execute", "Write Back", "Decode", "Fetch"],
    answer: "B",
    explain: "Write Back เป็นขั้นตอนสุดท้ายของ Pipeline เพื่อบันทึกผลลัพธ์"
  },
  {
    text: "เทคนิคใดใช้เพิ่ม Throughput ของ CPU",
    choices: ["Stalling", "Pipelining", "Interrupt", "Polling"],
    answer: "B",
    explain: "Pipelining ช่วยเพิ่ม Throughput โดยทำหลายคำสั่งพร้อมกัน"
  },
  {
    text: "เมื่อเกิด Control Hazard ต้องใช้เทคนิคใดจัดการ",
    choices: ["Branch Prediction", "Forwarding", "Caching", "DMA"],
    answer: "A",
    explain: "Branch Prediction ช่วยลดการหน่วงของ Control Hazard"
  },
  {
    text: "ถ้าใช้ Cache แบบ Write-Through ผลคืออะไร",
    choices: [
      "ข้อมูลอัปเดตในทั้ง Cache และ Main Memory",
      "ข้อมูลอัปเดตเฉพาะ Cache",
      "ข้อมูลไม่อัปเดตใน Memory",
      "ข้อมูลถูกลบออกทันที"
    ],
    answer: "A",
    explain: "Write-Through เขียนข้อมูลลงทั้ง Cache และ Main Memory ทุกครั้ง"
  },
  {
    text: "Virtual Address ถูกแปลงเป็น Physical Address โดยใคร",
    choices: ["ALU", "CU", "MMU", "DMA"],
    answer: "C",
    explain: "MMU (Memory Management Unit) ทำหน้าที่แปลง Address"
  },
  {
    text: "Hazard ใดเกิดจากคำสั่งใช้ Hardware ชุดเดียวกันพร้อมกัน",
    choices: ["Structural", "Control", "Data", "Timing"],
    answer: "A",
    explain: "Structural Hazard คือการแย่งใช้ Hardware เดียวกันหลายคำสั่ง"
  }
);

// ----------------------------
// ✅ แสดงคะแนนและเฉลยทั้งหมดเมื่อทำครบ
// ----------------------------
function showResults() {
  // ซ่อน quiz-box เดิมไว้
  document.getElementById("quiz-box").classList.add("hidden");

  // แสดงกล่องผลลัพธ์
  const resultBox = document.getElementById("result-box");
  resultBox.classList.remove("hidden");

  // แสดงคะแนนรวม
  const scoreText = document.getElementById("score");
  scoreText.textContent = `คุณได้คะแนน ${score} / ${questions.length} ข้อ`;

  // ล้างเฉลยเก่าออกก่อน
  const answerList = document.getElementById("answer-list");
  answerList.innerHTML = "";

  // วนลูปแสดงเฉลยครบทุกข้อ
  questions.forEach((q, i) => {
    const userAns = userAnswers[i] || "-";
    const isCorrect = userAns === q.answer ? "✅" : "❌";
    const correctText = q.choices[q.answer.charCodeAt(0) - 65];

    const div = document.createElement("div");
    div.className = "answer-block";
    div.innerHTML = `
      <h3>ข้อ ${i + 1}: ${q.text}</h3>
      <p><b>${isCorrect} เฉลยที่ถูกต้อง:</b> ${correctText}</p>
      <p>💡 ${q.explain}</p>
      <hr>
    `;
    answerList.appendChild(div);
  });
}

// ----------------------------
// ⚙️ ส่วนควบคุมหลักของระบบแบบทดสอบ
// ----------------------------
const questionText = document.getElementById("question");
const choiceButtons = document.querySelectorAll(".choice");
const nextButton = document.getElementById("next-btn");
const quizContainer = document.querySelector(".quiz-container");

function loadQuestion() {
  const q = questions[current];
  questionText.textContent = `ข้อ ${current + 1}: ${q.text}`;
  choiceButtons.forEach((btn, i) => {
    btn.textContent = q.choices[i];
    btn.classList.remove("selected");
  });
}

function selectAnswer(choice) {
  userAnswers[current] = choice;
  choiceButtons.forEach((btn) => btn.classList.remove("selected"));
  const index = choice.charCodeAt(0) - 65;
  choiceButtons[index].classList.add("selected");
}

function nextQuestion() {
  if (!userAnswers[current]) {
    alert("กรุณาเลือกคำตอบก่อน!");
    return;
  }

  const correct = questions[current].answer;
  if (userAnswers[current] === correct) score++;

  current++;

  if (current < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
}

function restartQuiz() {
  current = 0;
  score = 0;
  userAnswers = [];

  // ซ่อนหน้าผลลัพธ์
  const resultBox = document.getElementById("result-box");
  resultBox.classList.add("hidden");

  // แสดงหน้าทำข้อสอบใหม่
  const quizBox = document.getElementById("quiz-box");
  quizBox.classList.remove("hidden");

  // แสดงปุ่ม "ข้อต่อไป" อีกครั้ง
  const nextButton = document.getElementById("next-btn");
  nextButton.style.display = "block";

  // โหลดข้อแรกใหม่
  loadQuestion();
}
// ----------------------------
// 🚀 เริ่มโหลดข้อแรกเมื่อหน้าเว็บเปิด
// ----------------------------
window.addEventListener("load", () => {
  loadQuestion();
});

