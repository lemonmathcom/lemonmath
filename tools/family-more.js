'use strict';
const rows = [
 [
  "corner",
  "2–4",
  "Mất một góc, còn mấy góc?",
  "More corners after a cut?",
  "Nối trung điểm cạnh trên với trung điểm cạnh phải của tờ giấy vuông. Cắt theo đường đó, bỏ tam giác nhỏ. Phần còn lại có mấy góc?",
  "Join the midpoints of the top and right edges of a square. Cut off the small triangle along that line. How many corners remain? Count only the large piece.",
  "3;4;5",
  "3;4;5",
  "2",
  "Ba góc cũ vẫn ở đây. Nhưng con nhìn hai đầu đường cắt này. Mỗi đầu lại thành một góc mới. Ba thêm hai là năm!",
  "Three original corners are still there. Now trace the cut. Each end makes a new corner. Three plus two is five!",
  "Đánh dấu hai đầu của đường cắt.",
  "Mark both ends of the cut."
 ],
 [
  "flowers",
  "1–5",
  "Hai bông hoa đánh lừa mắt",
  "Which flower center is bigger?",
  "Nhụy hoa màu vàng nào lớn hơn, hay chúng bằng nhau?",
  "Which yellow flower center is bigger, or are they the same size?",
  "Trái;Phải;Bằng nhau",
  "Left;Right;Equal",
  "2",
  "Mình thử bỏ từng cánh hoa đi. Bây giờ, thầy trượt nhụy bên trái sang bên phải. Vừa khít luôn! Hai nhụy bằng nhau. Những cánh hoa xung quanh có thể làm mắt mình đoán khác đi.",
  "Let's take the petals away. Now slide one yellow circle right over the other. A perfect fit! The petals around each circle can change how big it looks.",
  "Thử che hết cánh hoa bằng hai tờ giấy.",
  "Cover the petals and compare just the centers."
 ],
 [
  "fold",
  "2–5",
  "Một lần bấm lỗ",
  "One punch, how many holes?",
  "Gấp đôi giấy vuông từ trái sang phải, rồi từ trên xuống. Bấm một lỗ tròn xuyên mọi lớp, không chạm mép hay nếp. Mở ra thấy mấy lỗ?",
  "Fold a square in half left to right, then top to bottom. Punch one hole through all layers away from folds and edges. How many holes when unfolded?",
  "2;4;8",
  "2;4;8",
  "1",
  "Mở nếp đầu tiên, mình thấy hai lỗ. Mở nốt nếp kia, mỗi lỗ lại có một bạn ở phía đối diện. Tất cả là bốn lỗ!",
  "Unfold it once and there are two holes. Unfold it again and each hole gets a partner across the crease. Four holes from one punch!",
  "Mỗi lần gấp đôi làm số lớp thay đổi ra sao?",
  "What happens to the number of layers with each fold?"
 ],
 [
  "socks",
  "1–4",
  "Tìm tất trong bóng tối",
  "Socks in the dark",
  "Có 10 tất xanh và 10 tất vàng, chiếc nào cũng đi được cả hai chân. Không nhìn, lấy ít nhất mấy chiếc để chắc có hai chiếc cùng màu?",
  "There are 10 blue and 10 yellow socks. All fit either foot. What is the fewest you must draw blind to guarantee a color match?",
  "3;2;11",
  "3;2;11",
  "0",
  "Nếu may mắn, hai chiếc đầu đã cùng màu rồi. Nhưng nếu một xanh, một vàng thì sao? Chiếc thứ ba dù màu gì cũng sẽ ghép được với một trong hai chiếc đầu. Vậy ba chiếc là đủ!",
  "You might get lucky with two. But what if the first is blue and the second is yellow? Whichever color comes out next, it will match one of those two. Three socks guarantee a pair!",
  "Thử để hai chiếc đầu khác màu.",
  "Suppose the first two are different colors."
 ],
 [
  "mirror",
  "2–4",
  "Đồng hồ trong gương",
  "The mirror clock",
  "Trong gương phẳng dựng đứng, mặt đồng hồ kim có kim phút hướng lên, kim giờ sang phải. Đồng hồ thật chỉ mấy giờ?",
  "In an upright mirror, a clock’s minute hand points up and its hour hand points right. What time is it really?",
  "3 giờ;6 giờ;9 giờ",
  "3 o’clock;6 o’clock;9 o’clock",
  "2",
  "Con tưởng tượng có một đường thẳng đứng qua tâm đồng hồ nhé. Qua gương, bên trái và bên phải đổi chỗ cho nhau. Kim dài vẫn chỉ lên trên, còn kim ngắn trên đồng hồ thật lại chỉ sang trái. Đúng chín giờ rồi!",
  "Picture a line down the middle of the clock. The top stays at the top, but left and right trade places in the reflection. The real short hand points left. It's nine o'clock!",
  "Giữ mốc 12 ở trên và đổi trái với phải.",
  "Keep twelve at the top and swap left and right."
 ],
 [
  "rice",
  "2–5",
  "Quả cân đặt nhầm bên?",
  "The missing weight",
  "Muốn cân đúng 2 g gạo trong một lần bằng cân hai đĩa, đặt hai quả cân rời 1 g và 3 g thế nào? Có thể đặt quả cân lên bất kỳ đĩa nào.",
  "How should you arrange 1 g and 3 g weights to measure 2 g of rice in one weighing? Rice can share a pan with a weight.",
  "Cùng đĩa;Hai đĩa khác nhau;Không thể",
  "Same pan;Opposite pans;Impossible",
  "1",
  "Mình đặt quả ba gam lên đĩa bên trái. Còn quả một gam, thầy đặt bên phải, cùng phía với gạo. Rót gạo từ từ đến khi cân thăng bằng. Một gam cộng thêm hai gam vừa đúng ba gam. Phần gạo nặng hai gam rồi đấy!",
  "Put three grams on the left. Here's the trick. Put the one gram weight on the right, next to the rice. Slowly add rice until both pans balance. One gram plus two grams makes three. That's exactly two grams of rice!",
  "Gạo được phép đứng cùng một quả cân.",
  "Rice can share a pan with a weight."
 ],
 [
  "garden",
  "3–6",
  "Một sợi dây, hai khu vườn",
  "One fence, two gardens",
  "Dùng hết 16 cm dây không giãn, hai đầu vừa chạm nhau. Vườn 2 × 6 hay 4 × 4 trồng được nhiều cây hơn, mỗi ô vuông cạnh 1 cm trồng một cây?",
  "A 16 cm loop encloses a 2 × 6 or a 4 × 4 garden. One plant fits in each 1 cm square. Which fits more?",
  "4 × 4;2 × 6;Bằng nhau",
  "4 × 4;2 × 6;Equal",
  "0",
  "Mình đếm nhé. Hai hàng, mỗi hàng sáu cây, được mười hai cây. Bốn hàng, mỗi hàng bốn cây, được mười sáu cây. Vẫn sợi dây ấy mà mình trồng thêm được bốn cây!",
  "Count the rows. Two rows of six fit twelve plants. Four rows of four fit sixteen. Same fence, four extra plants!",
  "Mỗi hàng trồng được bao nhiêu cây?",
  "How many plants fit in each row?"
 ],
 [
  "ribbon",
  "3–6",
  "Viền giấy dài thêm từ đâu?",
  "Where did the ribbon go?",
  "Ruy băng vừa viền đủ thiệp 8 × 4 cm. Cắt thành hai hình vuông và viền riêng từng hình, không chừa mối nối. Dải cũ có đủ không, nếu thiếu thì thiếu bao nhiêu?",
  "Ribbon fits exactly around an 8 × 4 cm card. Cut it into two squares and trim each separately with no overlap. Is there enough ribbon? If not, how much more?",
  "Đủ;Thiếu 4 cm;Thiếu 8 cm",
  "Enough;4 cm short;8 cm short",
  "2",
  "Mình kéo hai tấm thiệp ra xa một chút nhé. Tất cả các mép cũ vẫn còn. Nhưng ngay chỗ vừa cắt lại xuất hiện hai mép mới, mỗi mép dài bốn xăng ti mét. Thế là mình cần thêm tám xăng ti mét ruy băng!",
  "Let's slide the pieces apart. Every old edge still needs its ribbon. Look at the cut. There are two brand new edges, each four centimeters long. We need eight more centimeters of ribbon!",
  "Tách hai hình và tìm những mép chưa có viền.",
  "Pull the pieces apart. Which edges have no ribbon?"
 ],
 [
  "diamond",
  "3–6",
  "Viên kim cương giữa tờ giấy",
  "A diamond in a square",
  "Nối trung điểm bốn cạnh liên tiếp của một hình vuông. Phần giữa hay cả bốn góc cộng lại có diện tích lớn hơn?",
  "Join consecutive side midpoints of a square. Is the center larger than all four corners combined, smaller, or equal?",
  "Ở giữa;Bằng nhau;Bốn góc",
  "Center;Equal;Corners",
  "1",
  "Mình gấp từng góc trắng vào tâm theo những đường vừa vẽ. Con nhìn này, bốn góc phủ vừa khít hình ở giữa. Không hở, cũng chẳng chồng lên nhau. Thế là hai phần bằng nhau, mỗi phần chiếm đúng nửa tờ giấy!",
  "Fold each corner in to the center along the lines. Watch how they cover the diamond. There are no gaps and no overlaps. Both parts take up the same amount of paper. Each is exactly half!",
  "Gấp bốn đỉnh vào tâm hình vuông.",
  "Fold the corners to the center."
 ],
 [
  "paint",
  "3–6",
  "Viên nào trốn được màu sơn?",
  "Can a cube escape the paint?",
  "Ghép 2 × 2 × 2 khối lập phương nhỏ, sơn kín cả sáu mặt ngoài rồi tách ra. Có bao nhiêu viên hoàn toàn không dính sơn?",
  "Paint all six outer faces of a 2 × 2 × 2 cube and separate the blocks. How many have no paint at all?",
  "Không có;1 viên;4 viên",
  "None;1 cube;4 cubes",
  "0",
  "Cả 8 viên đều ở góc. Mỗi viên có 3 mặt được sơn nên không có viên nào hoàn toàn sạch.",
  "Let's look in the middle. Surprise! All eight little cubes are at corners. Each has three faces on the outside, so every single cube gets three painted faces.",
  "Một khối ở góc chạm mấy mặt ngoài?",
  "How many outside faces touch a corner cube?"
 ],
 [
  "stack",
  "4–7",
  "Năm mặt biến mất",
  "Five hidden faces",
  "Ba xúc xắc xếp chồng trên bàn. Mặt trên cùng có 5 chấm. Hai mặt đối diện luôn có tổng 7. Tổng 5 mặt nằm ngang bị che, kể cả đáy, là bao nhiêu?",
  "Three stacked dice show 5 on top. Opposite sides sum to 7. Find the total on the five hidden horizontal faces, including the bottom.",
  "14;16;21",
  "14;16;21",
  "1",
  "Mặt dưới của con trên cùng có hai chấm, vì năm với hai là bảy. Hai con phía dưới, mỗi con giấu cả một cặp mặt đối diện. Vậy mình có hai cộng bảy cộng bảy, bằng mười sáu! Cũng có thể tính 3 × 7 − 5 = 16.",
  "The bottom of the top die must show two, because five and two make seven. Each die below hides a whole pair of opposite faces. That's two plus seven plus seven. Sixteen dots! Another way is 3 × 7 − 5 = 16.",
  "Tổng cả sáu mặt nằm ngang là bao nhiêu?",
  "Find the sum of all six horizontal faces first."
 ],
 [
  "marbles",
  "4–7",
  "Chín viên bi, hai lần cân",
  "Nine marbles, two weighings",
  "Trong 9 viên bi giống hệt nhau về hình dáng, 8 viên nặng bằng nhau và 1 viên nặng hơn. Chỉ dùng cân hai đĩa, không có quả cân. Hai lần cân có chắc tìm ra viên nặng hơn không?",
  "Nine marbles look alike. Eight weigh the same and one is heavier. Can you always find it in two weighings on a balance scale without weights?",
  "Không;Chỉ khi may;Luôn được",
  "No;Only with luck;Always",
  "2",
  "Chia 3 nhóm, cân 2 nhóm. Nếu bằng, chọn nhóm còn lại. Nếu lệch, chọn nhóm nặng. Trong nhóm vừa chọn, cân hai viên. Nếu cân bằng, viên thứ ba nặng nhất. Nếu lệch, lấy viên nặng hơn. Ví dụ, nhóm 1–3 cân bằng với 4–6, viên 8 nặng hơn 7.",
  "Weigh marbles 1–3 against 4–6. Keep the heavier group, or 7–9 if balanced. Compare two from this group. Keep the heavier one or, on a tie, the third. For example, the groups tie and 8 outweighs 7.",
  "Cân hai nhóm và để nhóm thứ ba sang bên.",
  "Weigh two groups and leave a third group aside."
 ],
 [
  "labels",
  "4–7",
  "Một lần rút, sửa ba nhãn",
  "One draw fixes three labels",
  "Có ba hộp bóng đóng kín. Một hộp toàn đỏ, một hộp toàn xanh, một hộp lẫn cả hai. Mọi nhãn đều sai. Rút một quả ở hộp mang nhãn nào để sửa chắc chắn cả ba?",
  "One box is all red, one all blue and one mixed. All labels are wrong. Which label should you pick to fix all three by drawing just one ball?",
  "Hai màu;Đỏ;Xanh",
  "Mixed;Red;Blue",
  "0",
  "Rút ở hộp ghi hai màu vì nó chỉ chứa một màu. Nếu rút xanh thì đây là hộp toàn xanh. Hộp ghi đỏ không thể là đỏ hay xanh nên phải là hộp lẫn. Hộp ghi xanh chứa toàn đỏ. Nếu rút đỏ, đổi vai trò hai màu.",
  "Draw from the mixed label. It has only one color. If you get blue, this box is blue. The red label cannot be red or blue, so it is mixed. The blue label is all red. Reverse the colors if you draw red.",
  "Hộp nào chắc chắn chỉ chứa một màu?",
  "Which box must hold just one color?"
 ],
 [
  "gears",
  "4–8",
  "Cỗ máy không chịu quay",
  "The gears that won’t turn",
  "Ba bánh răng ngoài ăn khớp từng đôi, trục cố định, không trượt. Nếu cố xoay bánh trên cùng, hai bánh dưới sẽ thế nào?",
  "Three external gears mesh pairwise on fixed axles without slipping. If you try to turn the top one, what happens below?",
  "Cùng chiều;Bị kẹt;Ngược chiều",
  "Same way;Jammed;Opposite ways",
  "1",
  "Con nhìn theo mũi tên nhé. Cả hai bánh dưới đều phải quay ngược chiều kim đồng hồ. Nhưng chúng cũng ăn khớp với nhau, nên lại phải quay ngược chiều nhau. Hai điều ấy không thể cùng xảy ra. Cỗ máy bị kẹt rồi!",
  "Follow the arrows. The top gear would make both bottom gears turn counterclockwise. But those bottom gears mesh with each other too, so they need to turn in opposite directions. They can't do both. The gears are stuck!",
  "Kiểm tra cả điểm chạm giữa hai bánh dưới.",
  "Check the contact between the bottom gears too."
 ],
 [
  "tower",
  "4–8",
  "Ba chiếc đĩa vượt tháp",
  "Three disks, three pegs",
  "Chuyển chồng ba đĩa khác cỡ từ A sang C, dùng đúng ba cọc. Mỗi lượt nhấc một đĩa trên cùng, không đặt đĩa lớn lên đĩa bé. Cần ít nhất mấy lượt?",
  "Move three disks from A to C using three pegs. Move one top disk per turn. Never put a bigger disk on a smaller one. What is the minimum number of moves?",
  "5;6;7",
  "5;6;7",
  "2",
  "Muốn đĩa lớn sang phải, mình phải dọn cả hai đĩa nhỏ sang giữa. Đĩa bé đi trước, đĩa vừa đi sau, đĩa bé lại lên trên. Ba lượt rồi! Chuyển đĩa lớn mất một lượt. Đưa hai đĩa kia sang cần thêm ba lượt. Vừa đủ bảy!",
  "Before the big disk can go right, the little pair must wait on the middle peg. Move the smallest, then the middle disk, then the smallest again. That's three moves. One for the biggest, then three more to rebuild the little tower. Seven moves!",
  "Trước khi chuyển đĩa lớn, hai đĩa nhỏ ở đâu?",
  "Where must the small disks be before the big one moves?"
 ],
 [
  "dice",
  "4–7",
  "Hai hay bảy dễ xuất hiện hơn?",
  "Two or seven?",
  "Gieo độc lập hai xúc xắc cân đối, mỗi viên có các số 1 đến 6. Tổng 2 hay 7 dễ xuất hiện hơn?",
  "Roll two independent fair dice numbered 1 through 6. Which total is more likely, 2 or 7?",
  "Tổng 7;Ngang nhau;Tổng 2",
  "Seven;Equal odds;Two",
  "0",
  "Muốn được hai, cả hai viên đều phải ra một chấm. Còn muốn được bảy, nếu viên đỏ ra một thì viên xanh cần sáu. Đỏ ra hai thì xanh cần năm. Cứ thế, có tới sáu cách được bảy. Chọn bảy dễ thắng gấp sáu lần!",
  "There's only one way to make two. Both dice have to show one. For seven, a red one goes with a blue six, a red two with a blue five, and so on. Six different pairs! Seven is six times as likely as two.",
  "Khi viên đỏ ra 6, viên xanh có thể giúp tổng nào?",
  "If red shows six, which total is still possible?"
 ],
 [
  "cards",
  "6–8",
  "Mặt sau của tấm thẻ",
  "What color is the other side?",
  "Có ba thẻ đỏ–đỏ, xanh–xanh, đỏ–xanh. Chọn ngẫu nhiên một thẻ rồi một mặt, cả 6 mặt có cơ hội như nhau. Thấy đỏ, xác suất mặt sau cũng đỏ là bao nhiêu?",
  "Three cards are red–red, blue–blue and red–blue. Pick a random card and side so all six faces are equally likely. Given red, how likely is red on the back?",
  "1/3;1/2;2/3",
  "1/3;1/2;2/3",
  "2",
  "Mình đếm các mặt đỏ nhé. Thẻ đỏ cả hai mặt cho hai cách nhìn thấy đỏ. Thẻ hai màu chỉ cho một cách. Trong ba cách ấy, có hai cách mặt sau cũng đỏ. Vậy cơ hội là hai phần ba!",
  "Count the red faces. Two belong to the all red card. Only one belongs to the mixed card. In two of those three cases the back is red too. That's two thirds!",
  "Đếm các mặt có thể nhìn thấy, kể cả hai mặt của cùng một thẻ.",
  "Count possible visible faces, even on the same card."
 ],
 [
  "corners",
  "5–8",
  "Bớt tám khối mà vẫn như cũ?",
  "Eight missing corners",
  "Khối lập phương 3 × 3 × 3 ghép từ 27 khối đơn vị. Lấy đi 8 khối ở góc, diện tích bề mặt thay đổi thế nào? Tính cả đáy và các mặt lõm.",
  "Remove all eight corner cubes of a 3 × 3 × 3 block. What happens to surface area, including the bottom and all dents?",
  "Giảm;Giữ nguyên;Tăng",
  "Less;Unchanged;More",
  "1",
  "Thử nhấc một viên ở góc lên nào. Ba mặt cũ biến mất. Nhưng ngay trong chỗ lõm, có ba mặt mới lộ ra. Mất ba lại thêm ba! Cả tám góc đều như vậy. Khối nhẹ hơn, mà diện tích cần sơn vẫn y nguyên. Vẫn có 6 × 9 = 54 mặt đơn vị.",
  "Lift just one corner block. Three outside faces disappear. Look into the empty space. Three new faces have appeared! Three out, three in. The same thing happens at all eight corners. There are fewer blocks, but just as much surface to paint. There are still 54 unit faces.",
  "Khi nhấc một khối góc, nhìn vào hốc vừa xuất hiện.",
  "Look inside the dent left by one corner."
 ],
 [
  "tubes",
  "6–9",
  "Ống cao có đựng được nhiều hơn?",
  "Which tube holds more?",
  "Hai tờ giấy mỏng 12 × 24 cm cuộn theo hai chiều thành ống trụ tròn, mép vừa chạm, có đáy phẳng. Ống nào chứa được nhiều hơn? Chiều cao tính bằng xăng-ti-mét.",
  "Roll two thin 12 × 24 cm sheets in different directions into circular cylinders. Join edges without overlap and seal the bases. Which holds more?",
  "Ống cao;Bằng nhau;Ống thấp",
  "Tall;Equal;Short",
  "2",
  "Miệng ống thấp có chu vi gấp đôi, nên đường kính cũng gấp đôi. Mình phóng to hình tròn ấy nhé. Diện tích đáy tăng gấp bốn lần. Dù chỉ cao bằng một nửa, ống thấp vẫn chứa được gấp đôi!",
  "The short tube is twice as far around, so its diameter doubles. Double the diameter of a circle and its area grows four times as large. The short tube is only half as tall, but it holds twice as much!",
  "Khi đường kính gấp đôi, diện tích đáy gấp mấy lần?",
  "What happens to the base area when the diameter doubles?"
 ],
 [
  "loop",
  "3–8",
  "Cắt một vòng thành… một vòng?",
  "One loop or two?",
  "Dán nối hai đầu dải A thành vòng thường. Dải B xoắn nửa vòng rồi dán. Người lớn cắt liên tục dọc chính giữa mỗi dải về điểm đầu. A và B lần lượt cho bao nhiêu vòng?",
  "Join strip A into a plain loop. Give strip B a half twist before joining. An adult cuts along each center line back to the start. How many loops do A and B make respectively?",
  "2 và 1;2 và 2;1 và 2",
  "2 and 1;2 and 2;1 and 2",
  "0",
  "Dải bình thường tách thành hai vòng. Còn dải xoắn, con nhìn này! Hai nửa nối tiếp nhau ở mối dán. Mình kéo ra được một vòng duy nhất, dài gấp đôi và hẹp đi một nửa.",
  "The ordinary strip gives us two loops. Now look at the twisted one. At the join, one half leads right into the other. We get one long loop, twice as long and half as wide!",
  "Bắt đầu với vòng thường. Ở vòng xoắn, lần theo một bên của vạch giữa qua mối dán.",
  "Try the plain ring first. Trace one side of the center line across the twist."
 ],
 [
  "race",
  "2–5",
  "Vượt hai bạn, về thứ mấy?",
  "Passing two runners",
  "Trên đường chạy thẳng, Mai đang chạy ở vị trí thứ tư. Mai lần lượt vượt hai bạn ngay phía trước. Không ai khác đổi chỗ hoặc bỏ cuộc. Mai đang thứ mấy?",
  "Mai is running fourth on a straight track. She passes the two runners just ahead of her. Nobody else changes places or drops out. What is her new rank?",
  "Thứ nhất;Thứ hai;Thứ ba",
  "First;Second;Third",
  "1",
  "Sau lần vượt đầu, Mai chiếm vị trí thứ ba. Lần sau, Mai lên thứ hai. Bạn dẫn đầu vẫn ở trước Mai.",
  "Mai moves from fourth to third, then from third to second. The leader is still ahead of her.",
  "Ai vẫn chạy trước Mai sau hai lần vượt?",
  "Who is still ahead after both passes?"
 ],
 [
  "ducks",
  "1–4",
  "Đàn vịt trốn sau bụi cỏ",
  "Duck detectives",
  "Vịt xếp một hàng. Có đúng hai con đứng trước vịt đeo nơ và đúng ba con đứng sau nó. Có mấy con vịt tất cả?",
  "Ducks stand in one line. Exactly two are ahead of the duck in a bow and three are behind it. How many ducks are there?",
  "5;7;6",
  "5;7;6",
  "2",
  "Hai con phía trước, một bạn đeo nơ và ba con phía sau. Nếu cộng 2 với 3 thôi, mình đã quên bạn đeo nơ!",
  "Count the two in front, the duck in the bow and the three behind. Adding just two and three leaves out the duck in the bow!",
  "Bạn đeo nơ thuộc nhóm trước hay nhóm sau?",
  "Is the duck in the bow in either group?"
 ],
 [
  "sundays",
  "3–6",
  "Sáu Chủ nhật trong một tháng?",
  "Six Sundays in a month?",
  "Một tháng có 31 ngày. Nhiều nhất có thể có bao nhiêu ngày Chủ nhật trong tháng đó?",
  "In a 31-day month, what is the greatest possible number of Sundays?",
  "5;4;6",
  "5;4;6",
  "0",
  "Nếu mùng 1 là Chủ nhật, ta có các ngày 1, 8, 15, 22, 29. Lần tiếp theo sẽ là ngày 36, đã sang tháng sau. Bắt đầu muộn hơn cũng không thể có thêm.",
  "If the first is Sunday, the dates are 1, 8, 15, 22 and 29. A sixth would require day 36. A later start cannot fit more.",
  "Thử đặt Chủ nhật đầu tiên vào mùng 1.",
  "Put the earliest possible Sunday on day one."
 ],
 [
  "weekend",
  "4–7",
  "Ba ngày được tặng thêm",
  "Three extra days",
  "Một tháng có 31 ngày và có 5 thứ Sáu, 5 thứ Bảy, 5 Chủ nhật. Mùng 1 là thứ mấy?",
  "A 31-day month has five Fridays, five Saturdays and five Sundays. What weekday is the first?",
  "Thứ năm;Thứ sáu;Thứ bảy",
  "Thursday;Friday;Saturday",
  "1",
  "Bốn tuần trọn vẹn dùng 28 ngày. Ba ngày còn lại lặp lại ba thứ đầu tiên của tháng. Muốn có thêm thứ Sáu, thứ Bảy và Chủ nhật thì tháng phải bắt đầu từ thứ Sáu.",
  "Four weeks use 28 days. The extra three repeat the first three weekdays of the month. Friday, Saturday and Sunday must therefore start the month.",
  "Gạch bốn nhóm, mỗi nhóm 7 ngày.",
  "Cross off four groups of seven days."
 ],
 [
  "reverse",
  "4–6",
  "Số tự quay lưng",
  "The backward number",
  "Số nào trong ba lựa chọn, khi nhân 3 rồi trừ 2, thành số viết ngược hai chữ số của nó?",
  "Which choice becomes its own two-digit reversal when tripled and reduced by 2?",
  "18;28;38",
  "18;28;38",
  "1",
  "28 × 3 = 84. Bớt 2 còn 82, đúng là 28 viết ngược. Hai lựa chọn kia cho 52 và 112.",
  "Triple 28 to get 84. Subtract 2 for 82, the reverse of 28. The others give 52 and 112.",
  "Đảo hai chữ số trước rồi so.",
  "Reverse each choice first.",
  "AB × 3 − 2",
  "= BA",
  "28 → 84 → 82"
 ],
 [
  "wrong",
  "3–6",
  "Bắt lỗi thẻ số",
  "Spot the typo",
  "Thẻ ghi 28 nhân 6 rồi trừ 2 sẽ bằng 82. Chỉ được sửa số 6. Phải thay bằng số nào?",
  "A card claims 28 times 6 minus 2 is 82. You can only change the 6. What replaces it?",
  "2;4;3",
  "2;4;3",
  "2",
  "28 × 6 − 2 = 166. Tính ngược, 82 + 2 = 84, rồi 84 chia 28 được 3.",
  "The card gives 166. Work backward. Add 2 to 82 to get 84, then divide by 28 to get 3.",
  "Hoàn lại 2 đã trừ.",
  "Undo the subtraction.",
  "28 × 6 − 2",
  "28 × ? − 2 = 82",
  "28 × 3 − 2 = 82"
 ],
 [
  "jumps",
  "4–6",
  "Bậc thang kỳ lạ",
  "Growing jumps",
  "Bước đầu cộng 11. Mỗi bước sau dài thêm đúng 22. Sau 104 là số nào?",
  "The first jump adds 11. Each jump grows by 22. What comes after 104?",
  "181;159;203",
  "181;159;203",
  "0",
  "Các bước là 11, 33, 55, 77. Từ 104 nhảy thêm 77 sẽ đến 181.",
  "The jumps are 11, 33, 55 and 77. Add 77 to 104 for 181.",
  "Tính độ dài từng bước.",
  "Subtract neighboring values.",
  "5 → 16 → 49",
  "49 → 104 → ?",
  "104 + 77 = 181"
 ],
 [
  "double-plus",
  "2–5",
  "Robot tặng thêm hai",
  "Two extra gifts",
  "Robot luôn nhân đôi số hiện tại rồi tặng thêm 2. Đến lượt sau 46, con nhận được mấy món?",
  "A robot doubles your total and adds two gifts. What comes after 46?",
  "92;94;96",
  "92;94;96",
  "1",
  "Hai nhóm 46 được 92, thêm hai món nữa là 94.",
  "Two sets of 46 make 92. Two more make 94.",
  "Đừng quên hai món cuối.",
  "Remember the last two gifts.",
  "1 → 4 → 10",
  "22 → 46 → ?",
  "46 × 2 + 2 = 94"
 ],
 [
  "double-minus",
  "3–5",
  "Một viên lăn mất",
  "One rolls away",
  "Mỗi lần mình nhân đôi số bi rồi bớt đúng 1 viên. Từ 25 viên, lần sau còn bao nhiêu?",
  "At every turn double the number of marbles, then take one away. What follows 25?",
  "49;50;51",
  "49;50;51",
  "0",
  "Hai nhóm 25 được 50. Một viên lăn đi còn 49.",
  "Two groups of 25 make 50. One rolls away, leaving 49.",
  "Thử quy tắc với 13 trước.",
  "Try the rule on 13 first.",
  "4 → 7 → 13",
  "13 → 25 → ?",
  "25 × 2 − 1 = 49"
 ],
 [
  "odd-garden",
  "3–6",
  "Vườn cây thứ tư",
  "The fourth garden",
  "Vườn thứ nhất có 1 hàng 1 cây. Mỗi vườn sau thêm 1 hàng và thêm 2 cây vào số cây mỗi hàng. Vườn thứ tư có mấy cây?",
  "Garden one is a single plant. Each new garden has one more row and two more plants per row. How many plants in garden four?",
  "24;32;28",
  "24;32;28",
  "2",
  "Lần lượt là 1 × 1, 2 × 3, 3 × 5 rồi 4 × 7. Vậy vườn thứ tư có 28 cây.",
  "The rectangles grow from 1 × 1 to 2 × 3 to 3 × 5 and then 4 × 7. That gives 28.",
  "Đếm số cây mỗi hàng theo số lẻ.",
  "Count odd numbers across each row.",
  "1 × 1    2 × 3    3 × 5",
  "1    6    15    ?    45",
  "4 × 7 = 28"
 ],
 [
  "machine",
  "4–7",
  "Máy dùng một số hai lần",
  "One number twice",
  "Bắt đầu từ 2. Ở lượt thứ n (tính từ 1), nhân số đang có với n rồi cộng n. Sau lượt thứ n (tính từ 1)ăm máy hiện gì?",
  "Start at 2. On turn n, multiply the current number by n and add n. What appears after turn five?",
  "560;565;570",
  "560;565;570",
  "1",
  "Qua bốn lượt ta có 3, 8, 27, 112. Lượt 5 được 112 × 5 + 5 = 565.",
  "The first four turns give 3, 8, 27 and 112. Multiply 112 by 5 and add 5 for 565.",
  "Hệ số và số cộng giống nhau.",
  "The multiplier is also the addend.",
  "2 → 3 → 8 → 27",
  "27 → 112 → ?",
  "112 × 5 + 5 = 565"
 ],
 [
  "hundred",
  "2–5",
  "Hai túi luôn đủ một trăm",
  "Two bags, always a hundred",
  "Hai túi có 0 và 100 hạt. Mỗi lượt chuyển 6 hạt từ túi phải sang trái. Sau 4 lượt, hai túi có bao nhiêu hạt theo thứ tự trái, phải?",
  "The left and right bags start with 0 and 100 beads. Move 6 from right to left per turn. How many are in each after four turns, left first?",
  "24, 76;18, 82;30, 70",
  "24, 76;18, 82;30, 70",
  "0",
  "Túi trái nhận 4 × 6 = 24. Còn lại 100 − 24 = 76 ở túi phải.",
  "The left bag gets 4 × 6 = 24. The right keeps 100 − 24 = 76.",
  "Sau ba lượt, túi trái có 18.",
  "The left has 18 after three turns.",
  "0 + 100    6 + 94",
  "12 + 88    18 + 82",
  "24 + 76 = 100"
 ],
 [
  "odd-hop",
  "4–6",
  "Đoàn tàu số lẻ",
  "The odd train",
  "Bắt đầu tại 1. Lần lượt nhân với các số lẻ dương liên tiếp từ 1. Sau 105 là số nào?",
  "Start at 1. Multiply by consecutive positive odd numbers starting with 1. What comes after 105?",
  "735;840;945",
  "735;840;945",
  "2",
  "Các thừa số là 1, 3, 5, 7 rồi 9. Lấy 105 × 9 được 945.",
  "The factors are 1, 3, 5, 7 and then 9. Multiply 105 by 9 for 945.",
  "Tìm số lẻ ngay sau 7.",
  "Find the odd number after 7.",
  "1 → 1 → 3",
  "15 → 105 → ?",
  "105 × 9 = 945"
 ],
 [
  "tracks",
  "3–6",
  "Đua trên hai đường ray",
  "Two racing tracks",
  "Mỗi lượt tàu A thêm 14 km, tàu B thêm 16 km. Cùng đi từ mốc 0, sau 5 lượt hai tàu ở đâu theo thứ tự A, B?",
  "Train A advances 14 km per turn and B advances 16. Both start at zero. Where are they after five turns, A first?",
  "70, 78;70, 80;72, 80",
  "70, 78;70, 80;72, 80",
  "1",
  "Tàu A đi 14 × 5 = 70 km. Tàu B đi 16 × 5 = 80 km.",
  "A travels 14 × 5 = 70 km and B travels 16 × 5 = 80 km.",
  "Đọc từng hàng riêng biệt.",
  "Read one row at a time.",
  "14   28   42   56   ?",
  "16   32   48   64   ?",
  "70 km   •   80 km"
 ],
 [
  "toggle",
  "3–6",
  "Hai nút đổi phiên",
  "Buttons take turns",
  "Mỗi lượt nhân đôi, rồi luân phiên cộng 1 và trừ 1. Bắt đầu bằng cộng 1. Số ngay sau 37 là gì?",
  "Double each time, then alternate adding and subtracting 1. Start with addition. What follows 37?",
  "73;74;75",
  "73;74;75",
  "2",
  "Từ 19 tới 37 vừa trừ 1 sau khi nhân đôi. Lần này cộng 1 nên 37 × 2 + 1 = 75.",
  "The step from 19 to 37 used minus one. Now add one after doubling to reach 75.",
  "Lượt vừa rồi bấm nút nào?",
  "Which button was used last?",
  "2 → 5 → 9",
  "19 → 37 → ?",
  "74 + 1 = 75"
 ],
 [
  "twins",
  "4–7",
  "Hai cột biết cộng",
  "Two adding trails",
  "Trong mỗi hàng, từ ô thứ ba trở đi, cộng hai ô liền trước. Hai ô tiếp theo từ trên xuống là gì?",
  "In each row, add the two preceding entries to make the next one. What comes next, top then bottom?",
  "21, 37;21, 36;20, 37",
  "21, 37;21, 36;20, 37",
  "0",
  "Hàng trên có 8 + 13 = 21. Hàng dưới có 14 + 23 = 37.",
  "The top gives 8 + 13 = 21. The bottom gives 14 + 23 = 37.",
  "Chỉ nhìn hai số cuối mỗi hàng.",
  "Look only at the last pair in each row.",
  "1   2   3   5   8   13   ?",
  "1   4   5   9   14   23   ?",
  "21   •   37"
 ],
 [
  "boxes",
  "2–5",
  "Chín bánh, bốn hộp",
  "Nine pastries, four boxes",
  "Bốn hộp đều phải chứa đúng 3 bánh, tính cả bánh trong hộp con. Có 9 bánh, đã chia đều vào ba hộp nhỏ. Đặt mấy hộp nhỏ nguyên vẹn vào hộp lớn trống để thỏa mãn?",
  "Four boxes must each contain three pastries, counting pastries inside nested boxes. Nine are split evenly among three small boxes. How many whole small boxes go in the empty large box?",
  "1;2;3",
  "1;2;3",
  "0",
  "Đặt một hộp nhỏ vào hộp lớn. Ba bánh trong đó được tính cho cả hai hộp. Hai hộp kia ở ngoài. Đặt cả ba hộp vào sẽ thành 9 bánh trong hộp lớn.",
  "Nest one small box. Its three pastries count for both boxes. Leave the others outside. Nesting all three would put nine pastries in the large box.",
  "Có thể đếm cùng một nhóm cho hai hộp.",
  "A set of pastries can count for two boxes.",
  "[●●●]   [●●●]   [●●●]",
  "[  ?  ]",
  "[[●●●]]  [●●●]  [●●●]"
 ],
 [
  "months",
  "3–6",
  "Gấp bảy trăm hai mươi lần?",
  "Seven hundred and twenty times?",
  "Ông vừa tròn 60 tuổi, cháu vừa tròn một tháng. Nếu đo theo số tháng tuổi, tuổi ông gấp bao nhiêu lần tuổi cháu?",
  "Grandpa is exactly 60 years old and the baby is one month old. Using months as the unit, how many times as old is Grandpa?",
  "60;720;600",
  "60;720;600",
  "1",
  "Một năm có 12 tháng, nên 60 năm bằng 720 tháng. Chia cho 1 tháng được 720.",
  "A year has 12 months. Sixty years is 720 months. Divide by one month to get 720.",
  "Đổi về cùng đơn vị trước.",
  "Choose a common unit first.",
  "60 × 12",
  "? ÷ 1",
  "720 ÷ 1 = 720"
 ],
 [
  "rows",
  "3–6",
  "Máy bỏ một nhóm",
  "Remove one group",
  "Máy nhận hai số a và b, tính tích rồi trừ đi số thứ nhất. Nhập 4 và 10 được gì?",
  "A machine multiplies inputs a and b, then subtracts the first input. What does it return for 4 and 10?",
  "30;40;36",
  "30;40;36",
  "2",
  "Bốn nhóm mười có 40. Bớt 4 còn 36, cũng là bốn nhóm chín.",
  "Four groups of ten make 40. Remove four for 36, the same as four groups of nine.",
  "Tích ban đầu là 40.",
  "Start with a product of 40.",
  "2 × 11 − 2 = 20",
  "4 × 10 − 4 = ?",
  "4 × 9 = 36"
 ],
 [
  "zoo",
  "2–5",
  "Dấu chân bí ẩn",
  "Animal tracks",
  "Hai thẻ gấu được 14 điểm. Một gấu và một khỉ được 11 điểm. Một khỉ có mấy điểm?",
  "Two bear cards score 14. A bear and a monkey score 11. How many points is one monkey worth?",
  "4;7;3",
  "4;7;3",
  "0",
  "Một gấu có 7 điểm. Thay vào dòng hai, một khỉ được 11 − 7 = 4.",
  "One bear is worth 7. Substitute into the second line to get 11 − 7 = 4.",
  "Chia đôi điểm của hai gấu.",
  "Halve the two bears’ score.",
  "A + A = 14",
  "A + B = 11",
  "B = 11 − 7 = 4"
 ],
 [
  "camera",
  "3–6",
  "Đổi máy ảnh lấy màn hình",
  "The camera swap",
  "Máy ảnh A có số điểm gấp đôi màn hình B. Cả hai được 12. Một kính C và một máy ảnh A được 14. Kính được mấy điểm?",
  "Camera A scores twice as much as screen B. Together they score 12. Lens C and camera A score 14. What is C worth?",
  "4;8;6",
  "4;8;6",
  "2",
  "Ba phần bằng nhau được 12, nên B là 4 và A là 8. Còn lại C bằng 14 − 8 = 6.",
  "Three equal shares make 12. B is 4 and A is 8. That leaves 14 − 8 = 6 for C.",
  "Hãy đổi A thành hai B.",
  "Replace A with two copies of B.",
  "A = 2B     A + B = 12",
  "C + A = 14",
  "C = 14 − 8 = 6"
 ],
 [
  "garage",
  "3–6",
  "Gara đồ chơi",
  "Toy garage",
  "Ô tô A và xe máy B được 16 sao. Ô tô hơn xe máy 2 sao. Máy bay C ít hơn ô tô 5 sao. C được mấy sao?",
  "Car A and bike B earn 16 stars. A earns two more than B. Plane C earns five fewer than A. How many stars does C earn?",
  "2;4;7",
  "2;4;7",
  "1",
  "Bớt 2 sao từ tổng rồi chia đôi được 7 sao cho B. Vậy A là 9 và C là 9 − 5 = 4.",
  "Take two from 16 and halve the rest to get 7 for B. A gets 9 and C gets 9 − 5 = 4.",
  "Bỏ phần hơn để tìm hai phần bằng nhau.",
  "Remove the difference before halving.",
  "A + B = 16     A − B = 2",
  "C = A − 5",
  "9 − 5 = 4"
 ],
 [
  "sport",
  "3–6",
  "Tấm thẻ thể thao",
  "Sports cards",
  "Hai thẻ bóng rổ được 50 điểm. Mỗi thẻ vợt bằng một phần năm thẻ bóng rổ. Một bóng rổ và năm vợt được bao nhiêu điểm?",
  "Two basketball cards score 50. Each racket scores one fifth of a basketball. Find the score for a basketball and five rackets.",
  "30;50;75",
  "30;50;75",
  "1",
  "Một bóng được 25, một vợt được 5. Năm vợt bằng một bóng nên tổng là 50.",
  "One basketball scores 25 and one racket scores 5. Five rackets equal one basketball, so the total is 50.",
  "Đổi năm vợt lấy một thẻ bóng.",
  "Trade five rackets for one basketball.",
  "A + A = 50    5B = A",
  "A + 5B = ?",
  "25 + 25 = 50"
 ],
 [
  "fruit",
  "3–6",
  "Quầy trái cây",
  "Fruit stall",
  "Dứa A được 4 điểm. Dâu B và nho C mỗi loại gấp ba dứa. Dưa D bằng nửa dứa. B cộng C cộng D bằng bao nhiêu?",
  "Pineapple A scores 4. Strawberry B and grapes C each score triple A. Melon D scores half of A. Find B plus C plus D.",
  "26;28;24",
  "26;28;24",
  "0",
  "Dâu và nho được 12 điểm mỗi loại. Dưa được 2. Tổng bằng 12 + 12 + 2 = 26.",
  "Strawberry and grapes score 12 each. Melon scores 2. The total is 12 + 12 + 2 = 26.",
  "Chỉ có ba loại quả trong phép tính cuối.",
  "Only three fruits count in the final sum.",
  "A = 4    B = C = 3A",
  "D = A ÷ 2    B + C + D = ?",
  "12 + 12 + 2 = 26"
 ],
 [
  "rank",
  "2–5",
  "Hai lần về thứ năm mươi",
  "Fiftieth from both ends",
  "Không có ai đồng hạng. Linh đứng thứ 50 từ đầu và cũng thứ 50 từ cuối. Có tất cả bao nhiêu người?",
  "There are no ties. Linh is 50th from the front and 50th from the back. How many people are there?",
  "100;101;99",
  "100;101;99",
  "2",
  "Có 49 người trước và 49 người sau. Linh chỉ tính một lần, vậy là 49 + 1 + 49 = 99.",
  "There are 49 ahead and 49 behind. Count Linh once for a total of 99.",
  "Ai đứng ở cả hai vị trí thứ 50?",
  "Who appears in both counts?",
  "→ 50     ●     50 ←",
  "? + 1 + ?",
  "49 + 1 + 49 = 99"
 ],
 [
  "table",
  "4–8",
  "Chiếc bàn, mèo và rùa",
  "The cat and the turtle",
  "Mèo trên bàn, rùa dưới sàn, đỉnh đầu mèo cao hơn đỉnh đầu rùa 170 cm. Đổi chỗ, đỉnh đầu rùa cao hơn đỉnh đầu mèo 130 cm. Hai bạn giữ nguyên chiều cao. Mặt bàn cao bao nhiêu? Trong hình, A là mèo, B là rùa.",
  "With the cat on the table and turtle on the floor, the cat’s head is 170 cm higher. Swap them and the turtle’s head is 130 cm higher. Their heights stay fixed. How high is the tabletop? A is the cat and B is the turtle.",
  "140 cm;150 cm;160 cm",
  "140 cm;150 cm;160 cm",
  "1",
  "Lần đầu cộng phần chênh chiều cao hai bạn vào chiều cao bàn, lần sau trừ đúng phần ấy. Cộng hai số đo được hai lần chiều cao bàn. Lấy 300 chia 2 được 150 cm.",
  "The height difference is added once and subtracted once. Adding the gaps gives twice the table height. Divide 300 by two to get 150 cm.",
  "Cộng hai cảnh sau khi đổi chỗ.",
  "Add both measurements after the swap.",
  "170 cm   ⇄   130 cm",
  "2 × ? = 300 cm",
  "300 ÷ 2 = 150 cm"
 ],
 [
  "robots",
  "3–6",
  "Xưởng gấp hạc",
  "Paper crane factory",
  "Năm rô bốt giống nhau cùng làm được 5 con hạc trong 5 phút. Tốc độ không đổi, mỗi máy làm riêng. Ít nhất mấy máy làm được 100 con trong 100 phút?",
  "Five identical robots make five cranes together in five minutes. Each works independently at a constant rate. How many robots are needed for 100 cranes in 100 minutes?",
  "5;20;100",
  "5;20;100",
  "0",
  "Mỗi máy gấp một con trong 5 phút, nên gấp 20 con trong 100 phút. Cần 100 chia 20 bằng 5 máy.",
  "One robot makes one crane every five minutes, or 20 in 100 minutes. Divide 100 by 20 to get five robots.",
  "Một máy làm được bao nhiêu trong 100 phút?",
  "How many can one robot make in 100 minutes?",
  "5 × 1 = 5",
  "? × 20 = 100",
  "5 × 20 = 100"
 ],
 [
  "cloth",
  "2–5",
  "Nhát cắt cuối không cần thiết",
  "The missing cut",
  "Một dải vải dài 10 m. Mỗi ngày cắt ngang đúng một lần để tách 2 m, không gấp vải. Sau mấy ngày ta có toàn đoạn dài 2 m?",
  "A 10 m strip lies flat. Each day make one crosswise cut to separate 2 m. How many days until every piece is 2 m long?",
  "5;3;4",
  "5;3;4",
  "2",
  "Sau bốn lần cắt được bốn đoạn 2 m và phần còn lại cũng dài 2 m. Có năm đoạn mà chỉ cần bốn nhát.",
  "Four cuts remove four pieces. The leftover strip is already 2 m long. Five pieces need only four cuts.",
  "Đo phần còn lại sau lần thứ tư.",
  "Check what remains after cut four.",
  "10 m → 2 + 2 + 2 + 2 + 2",
  "? ",
  "5 − 1 = 4"
 ],
 [
  "rainbow",
  "1–3",
  "Ba cầu vồng giấy",
  "Three paper rainbows",
  "Mỗi tranh cầu vồng dùng cùng bộ 7 màu phân biệt. Cả ba tranh có tất cả bao nhiêu màu khác nhau?",
  "Three rainbow pictures use exactly the same seven distinct colors. How many different colors appear across the pictures?",
  "7;14;21",
  "7;14;21",
  "0",
  "Đỏ ở ba hình vẫn là một màu. Ta đếm 7 loại màu, dù có tới 21 dải màu.",
  "Red in three pictures is still one color. There are seven colors but 21 bands.",
  "Phân biệt số màu với số dải.",
  "Distinguish colors from bands.",
  "7     7     7",
  "? ",
  "7"
 ],
 [
  "trail",
  "4–7",
  "Hai đốm sáng",
  "Two lights on a trail",
  "Trong trò chơi, một đốm sáng đi hết đường mất 10 phút. Tốc độ thay đổi theo đoạn nhưng giống nhau ở hai hướng trên mỗi đoạn. Hai đốm đi từ hai đầu cùng lúc, sau bao lâu gặp nhau?",
  "A light takes 10 minutes to travel a trail. Speed varies by section but is the same in either direction on each section. Two lights start at opposite ends together. When do they meet?",
  "3 min;5 min;10 min",
  "3 min;5 min;10 min",
  "1",
  "Đo đường bằng thời gian đi qua từng đoạn. Mỗi phút hai đốm cùng đi hết hai phút đường. Chúng gặp nhau sau 5 phút, có thể không ở giữa đường.",
  "Measure each section by its travel time. Together they cover two minutes of travel each minute. They meet after five minutes, not necessarily halfway in distance.",
  "Hãy chia đôi thời gian, không chia đôi chiều dài.",
  "Halve the travel time, not the distance.",
  "→    10 min    ←",
  "? + ? = 10",
  "5 + 5 = 10"
 ],
 [
  "oranges",
  "1–4",
  "Quả cam trong giỏ",
  "The last orange",
  "Bốn bạn chia 4 quả cam. Mỗi bạn nhận đúng một quả và vẫn có một quả trong giỏ. Được phép tặng cả giỏ. Sau khi ba bạn lấy cam, bạn cuối nhận gì?",
  "Four children get one orange each, yet one of the four oranges stays in the basket. You may give the basket away. What does the last child get?",
  "Giỏ rỗng;Hai quả;Giỏ có cam",
  "Empty basket;Two oranges;Basket with fruit",
  "2",
  "Ba bạn lấy mỗi người một quả. Bạn cuối nhận chiếc giỏ cùng quả còn lại. Quả cam ấy vừa ở trong giỏ vừa thuộc về bạn.",
  "Three children take one each. The fourth gets the basket with its orange. That orange belongs to the child while staying inside.",
  "Một quả có thể thuộc về bạn mà vẫn ở trong giỏ.",
  "Can the child own the orange while it stays inside?",
  "●  ●  ●  ●",
  "●  ●  ●  [?]",
  "●  ●  ●  [●]"
 ],
 [
  "bridge",
  "2–5",
  "Ai qua cầu đồ chơi?",
  "Who crosses the toy bridge?",
  "Cầu trong trò chơi cho phép tối đa 10 khối mỗi lượt. Xe 8 khối chở 4 khối hàng, không được dỡ. Bạn lái là quân cờ 1 khối có thể rời xe. Ai có thể qua ngay?",
  "A game bridge allows at most 10 blocks at once. A truck weighs 8 plus 4 cargo blocks. No unloading. A one-block driver token can leave the truck. Who can cross now?",
  "Xe chở hàng;Chỉ người lái;Cả hai cùng qua",
  "Loaded truck;Driver alone;Both together",
  "1",
  "Xe và hàng đã nặng 12 khối, quá 10. Quân cờ có thể xuống đi riêng, xe và hàng ở lại.",
  "The loaded truck weighs 12, exceeding 10. The driver token crosses alone while the truck and cargo stay behind.",
  "Có cần đưa cả xe sang không?",
  "Does the truck have to cross?",
  "8 + 4 > 10",
  "1    10    12",
  "1 < 10 < 12"
 ],
 [
  "loops",
  "1–4",
  "Ba con số biến mất",
  "Vanishing digits",
  "Vẽ số 6 bằng một vòng kín và một nét móc, số 8 bằng hai vòng, số 9 bằng một vòng và một đuôi. Xóa móc, vòng trên của 8 và đuôi. Còn tất cả mấy vòng kín?",
  "Draw 6 as a loop and a hook, 8 as two loops, and 9 as a loop and a tail. Erase the hook, the top loop of 8 and the tail. How many closed loops remain?",
  "3;0;1",
  "3;0;1",
  "0",
  "Mỗi chữ số còn đúng một vòng kín. Ba hình số 0 có tổng giá trị bằng 0 nhưng vẫn có ba vòng.",
  "Each digit leaves one loop. Three zeros add to zero but still contain three loops.",
  "Đếm hình, đừng cộng giá trị.",
  "Count shapes, not their numerical value.",
  "6     8     9",
  "?     ?     ?",
  "3"
 ],
 [
  "paws",
  "1–4",
  "Những chân bị che",
  "Hidden legs",
  "Sáu con bò đồ chơi đều đủ bốn chân. Một tấm bìa che đúng hai chân của từng con. Nhìn thấy bao nhiêu chân?",
  "Six toy cows each have four legs. A screen hides two legs of every cow. How many legs can you see?",
  "24;6;12",
  "24;6;12",
  "2",
  "Mỗi con còn nhìn thấy hai chân. Sáu lần hai là 12 chân thấy được, dù tổng số chân vẫn là 24.",
  "Each cow shows two legs. Six pairs make 12 visible legs, even though there are still 24 in all.",
  "Mỗi con nhìn thấy mấy chân?",
  "How many legs show on one cow?",
  "6 × 4",
  "6 × (4 − 2)",
  "6 × 2 = 12"
 ],
 [
  "plus",
  "1–3",
  "Tìm lỗi trên bảng",
  "Fix the chalkboard",
  "Có bạn viết 1 + 2 = 4. Chỉ được thay chữ số ở vế phải để phép cộng đúng. Thay bằng số nào?",
  "Someone wrote 1 + 2 = 4. Change just the digit on the right to fix the addition. What digit works?",
  "2;3;5",
  "2;3;5",
  "1",
  "Một chấm ghép với hai chấm được ba chấm, nên thay 4 bằng 3.",
  "One dot together with two dots makes three. Replace four with three.",
  "Vẽ một chấm rồi thêm hai chấm.",
  "Draw one dot and add two more.",
  "1 + 2 = 4 ?",
  "●   +   ●●",
  "1 + 2 = 3"
 ],
 [
  "quiz",
  "2–5",
  "Một câu trả lời cho cả đội",
  "One answer for everyone",
  "Cừu có 50 thẻ phép tính. 20 thẻ ghi 1 + 3, các thẻ còn lại ghi 8 ÷ 2. Cừu có thể đọc cùng số nào để trả lời đúng mọi thẻ?",
  "A lamb has 50 cards. Twenty show 1 + 3 and the rest show 8 ÷ 2. What single answer works for every card?",
  "4;2;50",
  "4;2;50",
  "0",
  "Hai phép tính đều có kết quả 4. Số thẻ không ảnh hưởng đến đáp án của từng phép tính.",
  "Both expressions equal four. The number of cards does not change their answers.",
  "Thử tính một thẻ mỗi loại.",
  "Try one example of each type.",
  "1 + 3    8 ÷ 2",
  "50 × ?",
  "4 = 4"
 ],
 [
  "digits",
  "2–4",
  "Mười ký hiệu, vô số số",
  "Ten symbols, many numbers",
  "Viết liên tiếp các số từ 8 đến 12 theo hệ thập phân. Con dùng bao nhiêu chữ số khác nhau?",
  "Write the whole numbers from 8 through 12 in decimal notation. How many distinct digits do you use?",
  "8;4;5",
  "8;4;5",
  "2",
  "Ta dùng 8, 9, 1, 0 và 2. Chữ số 1 xuất hiện nhiều lần nhưng chỉ tính một loại.",
  "The digits are 8, 9, 1, 0 and 2. Count one only once, even though it appears repeatedly.",
  "Khoanh các ký hiệu chưa thấy trước đó.",
  "Circle each new symbol once.",
  "8   9   10   11   12",
  "? ",
  "0   1   2   8   9"
 ],
 [
  "ages",
  "4–7",
  "Khi tuổi ông chỉ còn gấp đôi",
  "When will it be double?",
  "Ông 56 tuổi, cháu 14 tuổi. Sau bao nhiêu năm nữa tuổi ông sẽ gấp đôi tuổi cháu?",
  "Grandpa is 56 and his grandchild is 14. In how many years will Grandpa be twice as old?",
  "14;28;42",
  "14;28;42",
  "1",
  "Ông luôn hơn cháu 42 tuổi. Khi tuổi ông gấp đôi, cháu phải 42 tuổi. Cần đợi 42 − 14 = 28 năm. Lúc ấy ông 84 tuổi.",
  "The age gap stays 42 years. At double the age, the grandchild must be 42. That takes 28 years and Grandpa will be 84.",
  "Hiệu hai tuổi có thay đổi không?",
  "Does the age gap change?",
  "56 − 14 = 42",
  "? + 14 = 42",
  "84 = 2 × 42"
 ],
 [
  "minutes",
  "1–4",
  "Nhìn số hai, đọc số mười",
  "Two means ten",
  "Kim phút của đồng hồ thường chỉ đúng số 2. Đã qua bao nhiêu phút kể từ đầu giờ?",
  "The minute hand points exactly to 2 on an ordinary clock. How many minutes past the hour is it?",
  "10;2;20",
  "10;2;20",
  "0",
  "Từ 12 đến 1 là 5 phút. Từ 1 đến 2 thêm 5 phút. Tổng cộng 10 phút.",
  "From 12 to 1 is five minutes. From 1 to 2 adds another five, for ten minutes.",
  "Một vòng có 60 phút và 12 khoảng bằng nhau.",
  "One hour has 60 minutes in 12 equal intervals.",
  "12 → 1 → 2",
  "60 ÷ 12",
  "2 × 5 = 10"
 ],
 [
  "fraction",
  "3–6",
  "Thêm vào dưới lại bé đi",
  "Bigger below, smaller share",
  "Hai thanh sô cô la bằng nhau. Một thanh chia đều 4 phần, một thanh chia đều 6 phần. Mỗi thanh lấy 3 phần. Phần lấy từ thanh nào nhiều hơn?",
  "Two identical chocolate bars are divided into four and six equal parts respectively. Take three pieces from each. Which gives more chocolate?",
  "3/6;Bằng nhau;3/4",
  "3/6;Equal;3/4",
  "2",
  "Ba phần sáu là nửa thanh. Ba phần tư lớn hơn nửa thanh. Cùng lấy ba phần, thanh chia ít phần hơn cho miếng lớn hơn.",
  "Three sixths is half. Three quarters is more than half. With the same number of pieces, fewer divisions give larger pieces.",
  "So mỗi phần đã lấy với nửa thanh.",
  "Compare each amount with half a bar.",
  "3/4    ?    3/6",
  " ",
  "3/4 > 3/6"
 ]
];
const topics = [
 [
  "Mắt và tay",
  "Look and try"
 ],
 [
  "Đồ vật quanh em",
  "Around the house"
 ],
 [
  "Gấp, cắt và so sánh",
  "Fold, cut and compare"
 ],
 [
  "Bí mật bên trong",
  "Hidden in plain sight"
 ],
 [
  "Máy móc và suy luận",
  "Machines and logic"
 ],
 [
  "Đoán rồi kiểm tra",
  "Guess and check"
 ],
 [
  "Hình đổi bất ngờ",
  "Shape surprises"
 ],
 [
  "Đếm và xem lịch",
  "Counting and calendars"
 ],
 [
  "Đảo số và bước nhảy",
  "Reversals and jumps"
 ],
 [
  "Nhân đôi và xếp hàng",
  "Double and arrange"
 ],
 [
  "Máy tính bí mật",
  "Secret number machines"
 ],
 [
  "Hai quy luật song hành",
  "Parallel patterns"
 ],
 [
  "Đổi góc nhìn",
  "New perspectives"
 ],
 [
  "Giải mã đồ vật",
  "Object codes"
 ],
 [
  "Tính điểm và xếp hạng",
  "Scores and ranks"
 ],
 [
  "Đo sao cho khéo",
  "Clever measures"
 ],
 [
  "Nhìn kĩ trước khi đếm",
  "A closer look"
 ],
 [
  "Đếm phần nhìn thấy",
  "Count what you see"
 ],
 [
  "Bắt lỗi và tìm điểm chung",
  "Spot the connection"
 ],
 [
  "Tuổi, giờ và phân số",
  "Ages, time and fractions"
 ]
];
function extraArt(id,en,r,{text:T,rect:R,line:L,ball:B,times:N,k,g,y,red,blue}){
 const S=(vi,eg)=>en?eg:vi, pale='#c3ebdd',w='#fff',peach='#ffcfad';
 const poly=(s,c)=>'<polygon points="'+s+'" stroke="'+k+'" stroke-width="2" fill="'+c+'"/>';
 const tag=(s)=>T(180,203,s,17),sq=(x,v,a,c)=>R(x,v,a,a,c,1);
 const clock=x=>B(x,95,75,k)+B(x,95,71,w)+N(12,i=>B(x+60*Math.cos(i*Math.PI/6),95+60*Math.sin(i*Math.PI/6),3,g))+L(x,95,x,48,k,6)+L(x,95,x+(r?-37:37),95,red,8)+B(x,95,6,k);
 const die=(x,v,num,c)=>R(x-24,v-24,48,48,c,7)+N(num,i=>{let a=[[],[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]][num][i];return B(x+(a%3-1)*13,v+(Math.floor(a/3)-1)*13,4,w)});
 const cube=(x,v,n,d)=>{let a='';for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let h=0;h<n;h++){
 if(r&&n===3&&i!==1&&j!==1&&h!==1)continue;
 let u=x+(i-j)*d;
 const P=(a,b)=>[u+d*a,v+(i+j)*d/2-h*d+d*b].join(',');
 a+=poly([P(0,0),P(1,.5),P(0,1),P(-1,.5)].join(' '),h<n-1?peach:y)+poly([P(-1,.5),P(0,1),P(0,2),P(-1,1.5)].join(' '),j<n-1?peach:pale)+poly([P(0,1),P(1,.5),P(1,1.5),P(0,2)].join(' '),i<n-1?peach:g)
 }return a};
 const tile=(x,b,n,m,on)=>N(n*m,i=>sq(x+i%n*24,b+Math.floor(i/n)*24,23,pale)+(on?B(x+i%n*24+11,b+Math.floor(i/n)*24+11,6,g):''));
 const disc=(x,v,n)=>R(x-18*n,v,n*36,18,[w,red,y,g][n],8);
 switch(id){
 case 'corner':return poly('105,22 180,22 255,97 255,172 105,172',pale)+(r?N(5,i=>B([105,180,255,255,105][i],[22,22,97,172,172][i],7,i===1||i===2?red:k)):poly('180,22 255,22 255,97',y))+tag(r?'3 + 2 = 5':'4 → ?');
 case 'flowers':return N(2,i=>{let x=90+i*180,n=i?8:6,d=i?40:56;return (r?'':N(n,j=>B(x+d*Math.cos(j*2*Math.PI/n),100+d*Math.sin(j*2*Math.PI/n),i?12:27,i?g:blue)))+B(x,100,22,k)+B(x,100,20,y)+(r?L(x-22,138,x+22,138,red,4):'')})+tag(r?'A = B':'A      ?      B');
 case 'fold':return sq(100,16,160,pale)+L(180,16,180,176,g)+L(100,96,260,96,g)+(r?N(4,i=>B(140+80*(i%2),56+80*(i>>1),11,k)):sq(181,97,79,y)+B(220,136,11,k)+T(140,64,'→',30)+T(220,64,'↓',30))+tag(r?'1 → 2 → 4':'× 2 → × 2');
 case 'socks':return N(3,i=>{let x=40+101*i,c=i===0?blue:i===1?y:r?blue:pale;return R(x,43,46,98,c,12)+R(x,108,73,39,c,20)+L(x+4,59,x+41,59,k,5)+(i===1?B(x+23,87,7,k):i===0||r?L(x+4,74,x+41,74,w,5):T(x+23,101,'?',24))})+tag(r?'1 + 1 + 1 = 3':S('10 xanh • 10 vàng','10 blue • 10 yellow'));
 case 'mirror':return clock(180)+tag(r?'9:00':S('Trong gương','Mirror image'));
 case 'rice':return L(64,85,296,85,k,6)+poly('180,85 158,174 202,174',g)+N(2,i=>{let x=88+184*i;return L(x,85,x-61,156)+L(x,85,x+61,156)+L(x-63,156,x+63,156,k,6)+R(x-25,36,50,36,y,8)+T(x,61,i?'1 g':'3 g')+(r?T(x,143,i?'1 + 2':'3',17):T(x,143,'?',17))})+tag(r?'3 = 1 + 2':S('2 g gạo','2 g of rice'));
 case 'garden':return tile(20,69,6,2,r)+tile(220,45,4,4,r)+T(92,166,'6 × 2')+T(268,166,'4 × 4')+tag(r?'12 < 16':'16 cm');
 case 'ribbon':return N(2,i=>{let x=70+110*i+(r?(i?20:-20):0);return sq(x,38,110,pale)+L(x,38,x+110,38,g,6)+L(x,148,x+110,148,g,6)+L(x+110*i,38,x+110*i,148,g,6)+L(x+110*(1-i),38,x+110*(1-i),148,red,r?6:2)+T(x+55,99,'4 cm',17)})+tag(r?'4 + 4 = 8 cm':'8 × 4 cm');
 case 'diamond':return sq(100,15,160,k)+sq(103,18,154,w)+poly('180,15 260,95 180,175 100,95',y)+(r?L(100,95,260,95)+L(180,15,180,175)+tag('½ = ½'):'');
 case 'paint':return cube(180,60,2,40)+tag(r?'0': '2 × 2 × 2');
 case 'corners':return cube(180,64,3,28)+tag(r?'−3 + 3 = 0':'3 × 3 × 3');
 case 'stack':return N(3,i=>R(96,48+44*i,90,42,[g,blue,k][i])+T(246,76+i*44,r?['5 + 2','1 + 6','3 + 4'][i]:'?',18))+poly('96,48 127,16 217,16 186,48',y)+N(5,i=>B([132,187,159,144,171][i],[25,25,32,40,40][i],3,k))+tag(r?'3 × 7 − 5 = 16':'5 + ? = 3 × 7');
 case 'marbles':return N(3,i=>R(13+i*115,32,105,117,r&&i<2?'#edf1ed':pale,16)+N(3,j=>{let x=43+i*115+44*(j%2)+(j===2?22:0),v=68+47*(j>>1);return B(x,v,20,r&&i===2&&j===1?red:g)+T(x,v+6,i*3+j+1,17,w)}))+tag(r?'(1,2,3) = (4,5,6)   •   7 < 8':'3 + 3 + 3');
 case 'labels':return N(3,i=>{let x=65+115*i;return R(x-48,55,96,105,pale,9)+R(x-51,46,102,17,k)+T(x,96,S(['Đỏ','Xanh','Lẫn'][i],['Red','Blue','Mix'][i]),17)+L(x-24,100,x+24,78,red)+(r?T(x,140,S(['Lẫn','Đỏ','Xanh'][i],['Mix','Red','Blue'][i]),17):T(x,140,'?'))})+tag(r?S('Nếu lấy được bóng xanh','If you draw blue'):S('Cả ba nhãn đều sai','All three labels are wrong'));
 case 'gears':return N(3,i=>{let x=[180,130,230][i],b=i?140:53;return B(x,b,50,k)+B(x,b,46,i?pale:y)+N(12,j=>B(x+45*Math.cos(j*.524),b+45*Math.sin(j*.524),4,k))+T(x,b+10,i?(r?'↶':'?'):'↷',32)})+(r?T(180,149,'×',36,red):'');
 case 'tower':return N(3,i=>L(65+115*i,40,65+115*i,155,g,8)+L(13+i*115,155,117+i*115,155,k,5)+T(65+115*i,185,'ABC'[i]))+N(3,i=>disc(r?295:65,134-i*20,3-i))+(r?T(178,27,'3 + 1 + 3 = 7'):T(180,26,'A → C'));
 case 'dice':return r?N(6,i=>{let x=25+114*(i%3),v=53+82*Math.floor(i/3);return die(x+14,v,i+1,red)+die(x+65,v,6-i,blue)})+tag('7'):die(135,90,1,red)+die(225,90,1,blue)+tag('2   /   7');
 case 'cards':return N(3,i=>N(2,j=>{let x=65+115*i,b=54+j*80,d=i===0||i===2&&!j;return R(x-42,b-33,84,66,d?red:blue)+T(x,b+6,S(d?'Đỏ':'Xanh',d?'Red':'Blue'),17,w)+(r&&d?B(x+31,b-22,6,y):'')}))+tag(r?'2 / 3':'A             B             C');
 case 'tubes':return N(2,i=>{let x=86+156*i,b=i?95:19,a=i?74:37;return R(x-a,b,2*a,172-b,g,1)+'<ellipse cx="'+x+'" cy="172" rx="'+a+'" ry="13" fill="'+g+'"/><ellipse cx="'+x+'" cy="'+b+'" rx="'+a+'" ry="13" fill="'+y+'"/>'+T(x,(b+172)/2+6,i?'12 cm':'24 cm',16,w)})+tag(r?'1 ×             2 ×':'A                 B');
 case 'loop':return N(2,i=>{let x=87+180*i;return '<ellipse cx="'+x+'" cy="100" rx="65" ry="48" stroke="'+g+'" stroke-width="22" fill="none"/>'+(i?poly('225,61 308,41 306,69 227,38',y):'')+T(x,109,r?(i?'1':'2'):'AB'[i],26)})+tag(r?S('Hai vòng • Một vòng','Two loops • One loop'):'0°              180°');
 case 'race':return N(4,i=>{let m=i===(r?1:3),x=299-79*i;return B(x,100,28,m?y:pale)+T(x,107,m?'M':i+1)+L(x-29,144,x+29,144,g,5)})+tag(r?'4 → 3 → 2':'M → →');
 case 'ducks':return N(6,i=>{let x=40+i*56;return !r&&i!==2?B(x,110,22,pale):B(x,112,22,y)+B(x-9,87,14,y)+B(x-14,84,3,k)+poly([x-30,90,x-22,86,x-22,94].join(' '),red)+(i===2?B(x-8,104,8,red):'')})+tag(r?'2 + 1 + 3 = 6':'←   2   •   3');
 case 'sundays':case 'weekend':return N(31,i=>{let x=48+44*(i%7),v=33+38*Math.floor(i/7);return R(x-18,v-17,36,33,r&&i%7<(id==='sundays'?1:3)?y:pale,4)+T(x,v+5,i+1,15)});
 default:throw Error('Missing puzzle '+id);
 }
}

function extraArt2(id,en,r,{text:T,rect:R,line:L,ball:B,times:N,k,g,y,red,blue},row){
 const pale='#c3ebdd',w='#fff',S=(a,b)=>en?b:a,tag=(s)=>T(180,199,s,19);
 const card=(x,v,s,c)=>R(x-39,v-31,78,62,c,12)+T(x,v+8,s,24);
 const tips=(s,n=24)=>T(180,192,s,n,g);
 const blocks=(n,x,v,width,high)=>N(n,i=>R(x+width*i,v,width-3,high,i%2?pale:y,5));
 const pair=(a,b,c,d)=>T(180,58,a.replace(/   +/g,"  •  "),21)+T(180,105,b.replace(/   +/g,"  •  "),21)+R(35,135,290,61,r?pale:y,16)+T(180,174,r?d:c,24);
 const arrow=(x,y)=>T(x,y,'→',22);
 if(id==='table')return N(2,i=>{let x=15+i*172,h=i?21:40,j=i?40:21;
 return L(x,166,x+152,166)+R(x+3,81,72,9,g)+R(x+9,90,8,76,g)+R(x+60,90,8,76,g)+R(x+23,81-h,31,h,i?blue:y)+R(x+106,166-j,31,j,i?y:blue)+L(x+85,81-h,x+85,166-j,red,2)+L(x+53,81-h,x+90,81-h)+L(x+85,166-j,x+113,166-j)+T(x+76,25,i?'130 cm':'170 cm',17)+T(x+36,81-h/2+5,i?'B':'A',14,i?w:k)+T(x+121,166-j/2+5,i?'A':'B',14,i?k:w)})+tag(r?'(170 + 130) ÷ 2 = 150 cm':'A ⇄ B');
 if(id==='boxes')return (r?R(8,40,115,112,g,15):R(123,124,115,65,pale,11))+N(3,i=>R(15+i*115,57,101,77,y,10)+N(3,j=>B(35+i*115+30*j,95,12,k)))+tag(r?S('Chỉ lồng 1 hộp','Nest one box'):'4 × 3   ?   9');
 if(id==='fraction')return N(2,j=>N(j?6:4,i=>R(30+i*300/(j?6:4),30+78*j,300/(j?6:4)-3,52,i<3?g:pale,5)))+tag(r?'3/4 > 3/6':'3/4  ?  3/6');
 if(id==='minutes')return B(180,99,91,k)+B(180,99,87,w)+N(12,i=>T(180+71*Math.sin(i*Math.PI/6),104-71*Math.cos(i*Math.PI/6),i||12,15,(r&&i<=2)?red:k))+L(180,99,230,70,g,6)+B(180,99,6,k)+T(304,110,r?'10 min':'?',18);
 if(id==='rainbow')return N(r?1:3,i=>N(7,j=>'<path fill="none" stroke="'+['#c33930','#ef7420','#eebf16','#369464','#2c8aca','#374ea8','#8955a4'][j]+'" stroke-width="'+(r?12:6)+'" d="M'+((r?180:65+i*115)-(r?120:53)+j*(r?12:6))+' 145 a'+((r?120:53)-j*(r?12:6))+' '+((r?120:53)-j*(r?12:6))+' 0 0 1 '+(2*((r?120:53)-j*(r?12:6)))+' 0"/>'))+tag(r?'7':'7    7    7');
 if(id==='oranges')return R(r?241:22,61,r?91:316,95,pale,14)+N(4,i=>B(66+73*i,108,27,'#ff9f21')+L(66+73*i,83,76+73*i,72,g,7))+tag(r?'1 + 1 + 1 + [1]':'4 → ?');
 if(id==='hundred')return N(2,i=>{let p=i?(r?76:82):(r?24:18);return R(38+170*i,38,113,120,pale,8)+R(38+i*170,158-p,113,p,y,8)+T(95+170*i,106,p,24)})+T(180,88,'←',23)+tag(r?'24 + 76 = 100':'← 6');
 if(id==='rank')return R(10,76,121,53,pale)+R(229,76,121,53,pale)+B(180,102,34,y)+T(180,108,'Linh')+T(71,109,r?'49':'50 →')+T(290,109,r?'49':'← 50')+tag(r?row[15]:'?');
 if(id==='cloth')return (r?blocks(5,20,72,65,60):R(20,72,320,60,pale))+N(4,i=>L(83+64*i,65,83+64*i,141,red,3))+T(180,43,'10 m')+tag(r?row[15]:'2 m × ?');
 if(id==='trail')return L(30,96,330,96,k,10)+N(4,i=>L([30,95,230,330][i],80,[30,95,230,330][i],112,k,3))+T(63,63,'3 min',15)+T(161,63,'2 min',15)+T(280,63,'5 min',15)+(r?B(230,96,14,y):B(30,96,14,y)+B(330,96,14,y))+tag(r?'5 + 5 = 10 min':'→     10 min     ←');
 if(id==='reverse'||id==='wrong')return card(68,93,id==='wrong'||r?'28':'AB',pale)+T(180,99,id==='wrong'?'× ? − 2':'× 3 − 2',20)+card(292,93,id==='wrong'||r?'82':'BA',y)+tag(r?row[15]:id==='wrong'?'28 × 6 = 168':'AB → BA');
 if(id==='odd-garden')return N(r?28:15,i=>B(180+29*(i%(r?7:5)-(r?3:2)),52+30*Math.floor(i/(r?7:5)),10,g))+tag(r?row[15]:'1 → 6 → 15 → ?');
 if(id==='quiz')return card(79,91,'1+3',pale)+card(281,91,'8÷2',y)+T(180,99,r?'4':'?',32)+tag(r?'4 = 4':S('50 thẻ','50 cards'));
 if(id==='paws')return N(6,i=>{let x=40+56*i;return R(x-21,66,42,44,pale)+B(x-12,61,13,g)+L(x-11,110,x-11,140,k,6)+L(x+11,110,x+11,140,k,6)})+tag(r?row[15]:'6 × ?');
 if(id==='bridge')return R(32,67,115,58,g)+R(147,88,43,37,blue)+B(65,128,16,k)+B(162,128,16,k)+T(92,104,'8 + 4',22,w)+B(r?294:210,106,17,y)+T(r?294:210,112,'1')+L(217,143,340,143,k,6)+T(278,171,'≤ 10',19);
 return pair(row[13],row[14],'?',row[15]);
}

module.exports={rows,topics,art(id,en,reveal,draw){const row=rows.find(x=>x[0]===id);return row.length===13?extraArt(id,en,reveal,draw):extraArt2(id,en,reveal,draw,row)}};

// Optional second round. Keep its reveal independent of the first puzzle.
const pictureRounds = {
 zoo: [
  ['🐨 + 🐨 − 🐪 = 🐥','3 × 🐥 = 33','🐥 − 🐒 = 7','🐨 − 3 = 🐒','🐪 = ?'],
  ['Bắt đầu từ ba chú gà con.','Start with the three chicks.'],
  ['Gà con được 33 ÷ 3 = 11 điểm. Khỉ được 11 − 7 = 4 điểm. Gấu túi được 4 + 3 = 7 điểm. Hai gấu túi được 14 điểm, nên lạc đà được 14 − 11 = 3 điểm.','Each chick scores 33 ÷ 3 = 11. The monkey scores 11 − 7 = 4 and the koala scores 4 + 3 = 7. Two koalas score 14, so the camel scores 14 − 11 = 3.']
 ],
 camera: [
  ['📷 = 📱 + 📱','8 − 📺 = 📺','🔬 = 2 + 📱','📱 = 📺','📷 + 📺 − 🔬 = ?'],
  ['Tách 8 điểm thành hai phần bằng nhau.','Split 8 points into two equal groups.'],
  ['Ti vi và điện thoại mỗi thứ được 4 điểm. Máy ảnh được 4 + 4 = 8 điểm. Kính hiển vi được 2 + 4 = 6 điểm. Dòng cuối là 8 + 4 − 6 = 6.','The TV and the phone each score 4. The camera scores 4 + 4 = 8 and the microscope scores 2 + 4 = 6. The last line gives 8 + 4 − 6 = 6.']
 ],
 garage: [
  ['🚙 − 2 = 🛴','🚙 + 🚙 + 🚙 = 27','🛴 = 🚁 − 1','🚁 = ✈️ + ✈️','✈️ = ?'],
  ['Ba ô tô được 27 điểm. Một ô tô được bao nhiêu?','Three cars score 27. What does one car score?'],
  ['Ô tô được 9 điểm, xe trượt được 9 − 2 = 7 điểm. Trực thăng hơn xe trượt 1 điểm nên được 8 điểm. Một máy bay được 8 ÷ 2 = 4 điểm.','The car scores 9 and the scooter scores 9 − 2 = 7. The helicopter scores one more than the scooter, so it scores 8. One plane scores 8 ÷ 2 = 4.']
 ],
 sport: [
  ['🎳 = 🏀 + 🏀','🎯 × 5 = 🏀','🎾 + 3 = 8','🎯 = 🎾','🎳 = ?'],
  ['Thử tìm điểm của quả bóng quần vợt trước.','Find the tennis ball first.'],
  ['Bóng quần vợt được 8 − 3 = 5 điểm. Bia cũng được 5 điểm. Bóng rổ được 5 × 5 = 25 điểm. Thẻ bowling được 25 + 25 = 50 điểm.','The tennis ball scores 8 − 3 = 5. The target scores 5 too. A basketball scores 5 × 5 = 25, so the bowling card scores 25 + 25 = 50.']
 ],
 fruit: [
  ['🍍 + 🍍 + 🍍 = 🍓','🍓 × 1 = 🍇','🍇 + 🍇 = 24','🍉 + 🍍 = 6','🍇 + 🍓 + 🍉 = ?'],
  ['Thử đi từ dòng thứ ba. Nhân với 1 làm số điểm thay đổi thế nào?','Try the third row first. What changes when you multiply by 1?'],
  ['Mỗi chùm nho được 12 điểm. Nhân với 1 vẫn giữ nguyên điểm nên dâu cũng được 12. Một quả dứa được 12 ÷ 3 = 4 điểm, miếng dưa được 6 − 4 = 2 điểm. Vậy tổng là 12 + 12 + 2 = 26.','Each bunch of grapes scores 12. Multiplying by 1 leaves the score unchanged, so the strawberry scores 12 too. The pineapple scores 12 ÷ 3 = 4, and the melon slice scores 6 − 4 = 2. The total is 12 + 12 + 2 = 26.']
 ]
};
module.exports.picture = function(id,en){
 const data = pictureRounds[id];
 if(!data)return '';
 const [eq,hint,answer]=data, n=en?1:0;
 const row=(s,i)=>'<div style="padding:4px 0;'+(i===4?'background:#ffecab;color:#10483d;border-radius:12px':'')+'">'+s+'</div>';
 return '<details class="fq-picture" id="pictures" style="margin:16px 0;padding:14px;background:#f3faf6;color:#123c34;border:1px solid #b3dbc8;border-radius:18px">'+
 '<summary style="cursor:pointer;font-weight:bold">'+(en?'Bonus round • Picture puzzle':'Vòng thêm • Giải mã bằng hình')+'</summary>'+
 '<p>'+(en?'Start fresh. Identical pictures have equal scores in this round. Find the missing number.':'Mình chơi lại từ đầu nhé. Trong vòng này, các hình giống nhau có cùng số điểm. Số nào thay cho dấu hỏi?')+'</p>'+
 '<div style="text-align:center;font:bold clamp(18px,5.5vw,28px)/1.6 system-ui;background:#fff;padding:6px;border-radius:14px">'+eq.map(row).join('')+'</div>'+
 '<details style="margin:16px 0"><summary style="cursor:pointer">'+(en?'One hint':'Cho con một gợi ý')+'</summary><p>'+hint[n]+'</p></details>'+
 '<details><summary style="cursor:pointer;font-weight:bold">'+(en?'Check the answer':'Xem cách giải')+'</summary><p>'+answer[n]+'</p></details></details>';
};
