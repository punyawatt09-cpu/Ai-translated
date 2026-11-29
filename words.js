// คำศัพท์เพิ่มเติม รูปแบบ: คำ|ประเภท:คำแปล|ประเภท:คำแปล   (n=noun, v=verb, adj=adj, adv=adv)
const EXTRA_RAW = `
time|n:เวลา, ครั้ง
day|n:วัน
night|n:กลางคืน
morning|n:ตอนเช้า
year|n:ปี
week|n:สัปดาห์
month|n:เดือน
hour|n:ชั่วโมง
minute|n:นาที
people|n:ผู้คน
person|n:บุคคล, คน
man|n:ผู้ชาย
woman|n:ผู้หญิง
child|n:เด็ก
family|n:ครอบครัว
mother|n:แม่
father|n:พ่อ
brother|n:พี่ชายหรือน้องชาย
sister|n:พี่สาวหรือน้องสาว
home|n:บ้าน|adv:ที่บ้าน, กลับบ้าน
room|n:ห้อง
door|n:ประตู
window|n:หน้าต่าง
table|n:โต๊ะ
chair|n:เก้าอี้
car|n:รถยนต์
bus|n:รถบัส
train|n:รถไฟ|v:ฝึกฝน
road|n:ถนน
street|n:ถนน
country|n:ประเทศ
world|n:โลก
life|n:ชีวิต
work|v:ทำงาน|n:งาน
job|n:งาน, อาชีพ
money|n:เงิน
price|n:ราคา
market|n:ตลาด
shop|n:ร้านค้า|v:ซื้อของ
store|n:ร้าน|v:เก็บ
name|n:ชื่อ|v:ตั้งชื่อ
number|n:ตัวเลข, หมายเลข
phone|n:โทรศัพท์|v:โทร
letter|n:จดหมาย, ตัวอักษร
story|n:เรื่องราว
question|n:คำถาม|v:ถาม, สงสัย
answer|n:คำตอบ|v:ตอบ
problem|n:ปัญหา
idea|n:ความคิด
way|n:ทาง, วิธี
thing|n:สิ่งของ
place|n:สถานที่|v:วาง
part|n:ส่วน
group|n:กลุ่ม
fire|n:ไฟ|v:ยิง, ไล่ออก
air|n:อากาศ
earth|n:โลก, ดิน
sun|n:ดวงอาทิตย์
moon|n:ดวงจันทร์
star|n:ดาว
sky|n:ท้องฟ้า
sea|n:ทะเล
river|n:แม่น้ำ
mountain|n:ภูเขา
tree|n:ต้นไม้
flower|n:ดอกไม้
animal|n:สัตว์
dog|n:สุนัข
cat|n:แมว
bird|n:นก
fish|n:ปลา|v:ตกปลา
rice|n:ข้าว
bread|n:ขนมปัง
meat|n:เนื้อ
milk|n:นม
egg|n:ไข่
fruit|n:ผลไม้
apple|n:แอปเปิล
coffee|n:กาแฟ
tea|n:ชา
body|n:ร่างกาย
head|n:ศีรษะ|v:มุ่งหน้าไป
face|n:ใบหน้า|v:เผชิญหน้า
eye|n:ตา
ear|n:หู
hand|n:มือ|v:ยื่นให้
heart|n:หัวใจ
health|n:สุขภาพ
doctor|n:แพทย์
hospital|n:โรงพยาบาล
student|n:นักเรียน, นักศึกษา
lesson|n:บทเรียน
test|n:การทดสอบ|v:ทดสอบ
class|n:ชั้นเรียน
language|n:ภาษา
music|n:ดนตรี
song|n:เพลง
movie|n:ภาพยนตร์
game|n:เกม
sport|n:กีฬา
picture|n:รูปภาพ
photo|n:รูปถ่าย
color|n:สี
news|n:ข่าว
office|n:สำนักงาน
company|n:บริษัท
government|n:รัฐบาล
law|n:กฎหมาย
war|n:สงคราม
peace|n:สันติภาพ
power|n:อำนาจ, พลัง
energy|n:พลังงาน
help|v:ช่วยเหลือ|n:ความช่วยเหลือ
call|v:โทรหา, เรียก|n:การโทร
change|v:เปลี่ยน|n:การเปลี่ยนแปลง
go|v:ไป
come|v:มา
see|v:เห็น, มอง
look|v:มอง|n:การมอง
watch|v:ดู|n:นาฬิกาข้อมือ
hear|v:ได้ยิน
listen|v:ฟัง
say|v:พูด, กล่าว
tell|v:บอก
ask|v:ถาม
think|v:คิด
know|v:รู้, รู้จัก
understand|v:เข้าใจ
want|v:ต้องการ
need|v:ต้องการ, จำเป็นต้อง|n:ความจำเป็น
like|v:ชอบ
give|v:ให้
take|v:เอา, พา
make|v:ทำ, สร้าง
do|v:ทำ
get|v:ได้รับ
put|v:วาง
buy|v:ซื้อ
sell|v:ขาย
pay|v:จ่าย
use|v:ใช้|n:การใช้
try|v:พยายาม, ลอง
start|v:เริ่ม|n:จุดเริ่มต้น
stop|v:หยุด|n:การหยุด
finish|v:ทำให้เสร็จ, เสร็จสิ้น
wait|v:รอ
live|v:อาศัยอยู่, มีชีวิต
die|v:ตาย
play|v:เล่น|n:การเล่น, ละครเวที
sing|v:ร้องเพลง
dance|v:เต้นรำ|n:การเต้นรำ
swim|v:ว่ายน้ำ
jump|v:กระโดด
sit|v:นั่ง
stand|v:ยืน
wear|v:สวมใส่
cook|v:ปรุงอาหาร|n:พ่อครัว, แม่ครัว
clean|v:ทำความสะอาด|adj:สะอาด
wash|v:ล้าง
cut|v:ตัด|n:รอยตัด
break|v:ทำให้แตก, หัก|n:การพัก
build|v:สร้าง
send|v:ส่ง
receive|v:ได้รับ
bring|v:นำมา
carry|v:แบกหาม, ถือ
move|v:เคลื่อนที่, ย้าย
turn|v:หมุน, เลี้ยว|n:ตา, ลำดับ
show|v:แสดง|n:การแสดง
find|v:พบ, หา
lose|v:สูญเสีย, แพ้
win|v:ชนะ
meet|v:พบ
join|v:เข้าร่วม
leave|v:จากไป, ออกจาก
stay|v:พัก, อยู่
remember|v:จำได้
forget|v:ลืม
believe|v:เชื่อ
hope|v:หวัง|n:ความหวัง
wish|v:ปรารถนา|n:ความปรารถนา
feel|v:รู้สึก
smile|v:ยิ้ม|n:รอยยิ้ม
laugh|v:หัวเราะ|n:เสียงหัวเราะ
cry|v:ร้องไห้|n:การร้องไห้
travel|v:เดินทาง|n:การเดินทาง
visit|v:เยี่ยม|n:การเยี่ยมชม
arrive|v:มาถึง
return|v:กลับ, คืน|n:การกลับมา
choose|v:เลือก
decide|v:ตัดสินใจ
explain|v:อธิบาย
describe|v:บรรยาย
check|v:ตรวจสอบ|n:การตรวจสอบ
count|v:นับ
pass|v:ผ่าน
teach|v:สอน
practice|v:ฝึกฝน|n:การฝึกฝน
spell|v:สะกด
translate|v:แปล
new|adj:ใหม่
old|adj:เก่า, แก่
young|adj:อ่อนวัย, หนุ่มสาว
long|adj:ยาว
short|adj:สั้น, เตี้ย
tall|adj:สูง
high|adj:สูง
low|adj:ต่ำ
hot|adj:ร้อน
cold|adj:หนาว, เย็น
warm|adj:อุ่น
cool|adj:เย็นสบาย
bad|adj:เลว, แย่
great|adj:ยอดเยี่ยม
nice|adj:ดี, น่ารัก
kind|adj:ใจดี|n:ชนิด
sad|adj:เศร้า
angry|adj:โกรธ
hungry|adj:หิว
thirsty|adj:หิวน้ำ
busy|adj:ยุ่ง
free|adj:ว่าง, ฟรี|v:ปล่อย
ready|adj:พร้อม
sure|adj:แน่ใจ
true|adj:จริง
false|adj:เท็จ
right|adj:ถูกต้อง|n:สิทธิ์, ด้านขวา
wrong|adj:ผิด
important|adj:สำคัญ
possible|adj:เป็นไปได้
different|adj:แตกต่าง
same|adj:เหมือนกัน
special|adj:พิเศษ
simple|adj:ง่าย, เรียบง่าย
hard|adj:ยาก, แข็ง|adv:อย่างหนัก
soft|adj:นุ่ม
heavy|adj:หนัก
light|adj:เบา, สว่าง|n:แสงสว่าง
dark|adj:มืด
bright|adj:สว่าง, ฉลาด
clear|adj:ชัดเจน|v:เคลียร์
full|adj:เต็ม
empty|adj:ว่างเปล่า
rich|adj:รวย
poor|adj:ยากจน
cheap|adj:ถูก
expensive|adj:แพง
safe|adj:ปลอดภัย|n:ตู้เซฟ
dangerous|adj:อันตราย
pretty|adj:น่ารัก|adv:ค่อนข้าง
ugly|adj:น่าเกลียด
funny|adj:ตลก
interesting|adj:น่าสนใจ
boring|adj:น่าเบื่อ
strong|adj:แข็งแรง
weak|adj:อ่อนแอ
sick|adj:ป่วย
healthy|adj:มีสุขภาพดี
late|adj:สาย, ช้า|adv:สาย
early|adj:เช้า, ก่อนเวลา|adv:แต่เนิ่นๆ
last|adj:สุดท้าย|v:คงอยู่
next|adj:ถัดไป|adv:ต่อมา
first|adj:แรก|adv:ก่อนอื่น
local|adj:ในท้องถิ่น
public|adj:สาธารณะ|n:ประชาชน
private|adj:ส่วนตัว
quick|adj:เร็ว
slow|adj:ช้า|v:ทำให้ช้าลง
loud|adj:เสียงดัง
quiet|adj:เงียบ
now|adv:ตอนนี้
then|adv:แล้ว, ตอนนั้น
today|adv:วันนี้|n:วันนี้
tomorrow|adv:พรุ่งนี้
yesterday|adv:เมื่อวาน
soon|adv:ในไม่ช้า
already|adv:แล้ว
still|adv:ยังคง|adj:นิ่ง
again|adv:อีกครั้ง
sometimes|adv:บางครั้ง
usually|adv:โดยปกติ
really|adv:จริงๆ
only|adv:เท่านั้น|adj:เพียงหนึ่งเดียว
also|adv:ด้วย, เช่นกัน
too|adv:เกินไป, ด้วย
here|adv:ที่นี่
there|adv:ที่นั่น
everywhere|adv:ทุกที่
together|adv:ด้วยกัน
alone|adv:ตามลำพัง|adj:โดดเดี่ยว
away|adv:ห่างออกไป
back|adv:กลับ|n:หลัง
up|adv:ขึ้น
down|adv:ลง
far|adv:ไกล|adj:ไกล
near|adv:ใกล้|adj:ใกล้
maybe|adv:บางที
perhaps|adv:บางที
almost|adv:เกือบ
just|adv:เพิ่ง, เพียง
even|adv:แม้แต่
enough|adv:พอ|adj:เพียงพอ
quite|adv:ค่อนข้าง
easily|adv:อย่างง่ายดาย
suddenly|adv:อย่างฉับพลัน
finally|adv:ในที่สุด
clearly|adv:อย่างชัดเจน
loudly|adv:เสียงดัง
quietly|adv:อย่างเงียบๆ
happily|adv:อย่างมีความสุข
badly|adv:แย่ๆ
hardly|adv:แทบจะไม่
nearly|adv:เกือบ
exactly|adv:อย่างแน่นอน, ตรงเป๊ะ
actually|adv:จริงๆ แล้ว
probably|adv:อาจจะ
certainly|adv:แน่นอน
especially|adv:โดยเฉพาะ
`;

const EXTRA = {};
const PMAP = {n: "noun", v: "verb", adj: "adj", adv: "adv"};
EXTRA_RAW.trim().split("\n").forEach(line => {
  const p = line.trim().split("|");
  if (p.length < 2) return;
  EXTRA[p[0]] = p.slice(1).map(s => {
    const i = s.indexOf(":");
    return {pos: PMAP[s.slice(0, i)], th: s.slice(i + 1), ex: ""};
  });
});
