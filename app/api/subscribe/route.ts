import { NextRequest, NextResponse } from "next/server";

// Newsletter content - 7 lessons
const newsletterContent = [
  {
    day: 1,
    title: "Đừng Đặt Mục Tiêu, Hãy Xây Dựng Bản Sắc: Bí Quyết Thay Đổi Từ Gốc Rễ",
    content: `
Nghịch lý tâm lý: Chúng ta thường tin rằng để đạt được điều gì đó, ta phải đặt ra mục tiêu cụ thể. Tuy nhiên, việc chỉ tập trung vào mục tiêu thường dẫn đến sự thất vọng khi không đạt được, hoặc mất động lực sau khi hoàn thành.

Giải thích khoa học: Não bộ con ngườii có xu hướng tìm kiếm sự nhất quán. Khi bạn định hình một bản sắc mới, não bộ sẽ ưu tiên các hành vi phù hợp với bản sắc đó để giảm thiểu mâu thuẫn nhận thức.

Micro-action: Viết ra 1 câu khẳng định bản sắc mà bạn muốn xây dựng. Đọc to câu này 3 lần mỗi sáng.
    `,
  },
  {
    day: 2,
    title: "Thao Túng Môi Trường Sống Để Thói Quen Tốt Tự Đến Với Bạn",
    content: `
Nghịch lý tâm lý: Chúng ta thường nghĩ rằng ý chí mạnh mẽ là chìa khóa để hình thành thói quen. Tuy nhiên, môi trường có sức mạnh định hình hành vi của chúng ta một cách vô thức.

Giải thích khoa học: Hệ thống kích hoạt lưới (RAS) giúp chúng ta chú ý đến những thông tin nổi bật. Khi các gợi ý cho thói quen tốt được làm rõ ràng, RAS sẽ kích hoạt hành vi tự động.

Micro-action: Đặt vật dụng liên quan đến thói quen ở nơi dễ thấy nhất trong tầm mắt.
    `,
  },
  {
    day: 3,
    title: "Công Thức Xếp Chồng Thói Quen Siêu Tốc",
    content: `
Nghịch lý tâm lý: Chúng ta thường cảm thấy khó khăn khi bắt đầu một thói quen mới hoàn toàn.

Giải thích khoa học: Khi bạn "xếp chồng thói quen", bạn đang tận dụng những đường mòn thần kinh đã vững chắc của một thói quen cũ để làm "mỏ neo" cho thói quen mới.

Micro-action: "Sau khi [Thói quen hiện tại], tôi sẽ [Thói quen mới]".
    `,
  },
  {
    day: 4,
    title: "Bí Mật Củaa Cơn Nghiện: Cú Hích Dopamine",
    content: `
Nghịch lý tâm lý: Chúng ta thường trì hoãn những việc cần làm nhưng lại dễ dàng sa đà vào những thú vui tức thì.

Giải thích khoa học: Dopamine được tiết ra mạnh mẽ hơn khi chúng ta *mong đợi* phần thưởng. Kỹ thuật "gói gọn sự cám dỗ" kết hợp việc cần làm với việc muốn làm.

Micro-action: Chỉ cho phép mình làm hoạt động bạn muốn *trong khi* đang thực hiện hoạt động bạn cần.
    `,
  },
  {
    day: 5,
    title: "Vượt Qua Sự Trì Trệ Với Quy Tắc 2 Phút",
    content: `
Nghịch lý tâm lý: Chúng ta thường trì hoãn vì cảm thấy việc quá lớn lao.

Giải thích khoa học: Não bộ tuân theo định luật nỗ lực tối thiểu. Quy tắc 2 phút giảm thiểu ma sát khi bắt đầu.

Micro-action: Thực hiện thói quen mới trong đúng 2 phút rồi dừng lại.
    `,
  },
  {
    day: 6,
    title: "Thiết Lập Phần Thưởng Tức Thì Cho Não",
    content: `
Nghịch lý tâm lý: Thói quen tốt khó duy trì vì phần thưởng không đến ngay lập tức.

Giải thích khoa học: Não bộ ưu tiên phần thưởng ngay lập tức. Hãy tự thưởng sau mỗi thói quen tốt.

Micro-action: Tự thưởng một niềm vui nhỏ ngay sau khi hoàn thành thói quen tốt.
    `,
  },
  {
    day: 7,
    title: "Đừng Phá Vỡ Chuỗi: Sức Mạnh Củaa Sự Kiên Trì",
    content: `
Nghịch lý tâm lý: Chúng ta nản lòng khi không thấy tiến bộ rõ ràng.

Giải thích khoa học: Hiệu ứng tiến triển cho thấy động lực tăng khi cảm thấy đã có phần tiến bộ.

Micro-action: Đánh dấu X vào mỗi ngày hoàn thành thói quen. Đặt mục tiêu không phá vỡ chuỗi.

---

Chúc mừng bạn đã hoàn thành chuỗi 7 ngày!
    `,
  },
];

// Brevo API configuration
const BREVO_API_KEY = process.env.BREVO_API_KEY;
const BREVO_LIST_ID = process.env.BREVO_LIST_ID || "2";
const SENDER_EMAIL = process.env.SENDER_EMAIL || "nganta666@gmail.com";
const SENDER_NAME = process.env.SENDER_NAME || "Kimi AI Content Lab";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, score, answers } = body;

    // Validate email
    if (!email || typeof email !== "string") {
      return NextResponse.json(
        { success: false, message: "Email là bắt buộc" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, message: "Email không hợp lệ" },
        { status: 400 }
      );
    }

    // Add contact to Brevo list
    const contactResponse = await fetch("https://api.brevo.com/v3/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": BREVO_API_KEY || "",
      },
      body: JSON.stringify({
        email,
        listIds: [parseInt(BREVO_LIST_ID)],
        attributes: {
          QUIZ_SCORE: score || 0,
          QUIZ_DATE: new Date().toISOString(),
        },
        updateEnabled: true,
      }),
    });

    if (!contactResponse.ok) {
      const errorData = await contactResponse.json();
      console.error("Brevo contact creation error:", errorData);
      
      // If contact already exists, update it
      if (errorData.code === "duplicate_parameter") {
        const updateResponse = await fetch(
          `https://api.brevo.com/v3/contacts/${email}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              "api-key": BREVO_API_KEY || "",
            },
            body: JSON.stringify({
              listIds: [parseInt(BREVO_LIST_ID)],
              attributes: {
                QUIZ_SCORE: score || 0,
                QUIZ_DATE: new Date().toISOString(),
              },
            }),
          }
        );

        if (!updateResponse.ok) {
          const updateError = await updateResponse.json();
          console.error("Brevo contact update error:", updateError);
        }
      } else {
        return NextResponse.json(
          { success: false, message: "Không thể thêm email vào danh sách" },
          { status: 500 }
        );
      }
    }

    // Send welcome email with Day 1 content
    const emailResponse = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-key": BREVO_API_KEY || "",
      },
      body: JSON.stringify({
        sender: {
          email: SENDER_EMAIL,
          name: SENDER_NAME,
        },
        to: [{ email }],
        subject: `🧠 Bài Học Ngày 1: ${newsletterContent[0].title}`,
        htmlContent: `
          <!DOCTYPE html>
          <html>
          <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Brain Focus Lab - Bài Học Ngày 1</title>
          </head>
          <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
            <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px 10px 0 0; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 24px;">🧠 Brain Focus Lab</h1>
              <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0 0;">Chuỗi bài học 7 ngày thiết lập lại sự tập trung</p>
            </div>
            
            <div style="background: #ffffff; padding: 30px; border: 1px solid #e0e0e0; border-top: none;">
              <h2 style="color: #667eea; font-size: 20px; margin-bottom: 20px;">📚 ${newsletterContent[0].title}</h2>
              
              <div style="background: #f8f9fa; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                <h3 style="color: #333; font-size: 16px; margin-bottom: 15px;">🎯 Nghịch lý tâm lý</h3>
                <p style="margin: 0; color: #555;">Chúng ta thường tin rằng để đạt được điều gì đó, ta phải đặt ra mục tiêu cụ thể. Tuy nhiên, việc chỉ tập trung vào mục tiêu thường dẫn đến sự thất vọng khi không đạt được, hoặc mất động lực sau khi hoàn thành.</p>
              </div>
              
              <div style="background: #e3f2fd; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                <h3 style="color: #1976d2; font-size: 16px; margin-bottom: 15px;">🔬 Giải thích khoa học</h3>
                <p style="margin: 0; color: #333;">Não bộ con ngườii có xu hướng tìm kiếm sự nhất quán. Khi bạn định hình một bản sắc mới, não bộ sẽ ưu tiên các hành vi phù hợp với bản sắc đó để giảm thiểu mâu thuẫn nhận thức.</p>
              </div>
              
              <div style="background: #fff3e0; padding: 20px; border-radius: 8px; border-left: 4px solid #ff9800;">
                <h3 style="color: #e65100; font-size: 16px; margin-bottom: 15px;">⚡ Micro-action cho hôm nay</h3>
                <p style="margin: 0; color: #333;">Viết ra 1 câu khẳng định bản sắc mà bạn muốn xây dựng (ví dụ: "Tôi là ngườii không bao giờ bỏ lỡ buổi tập"). Đọc to câu này 3 lần mỗi sáng.</p>
              </div>
            </div>
            
            <div style="background: #f5f5f5; padding: 20px; text-align: center; border-radius: 0 0 10px 10px;">
              <p style="color: #666; margin: 0 0 10px 0; font-size: 14px;">Bài học tiếp theo sẽ được gửi vào 8:00 sáng ngày mai.</p>
              <p style="color: #999; margin: 0; font-size: 12px;">© 2024 Brain Focus Lab - ${SENDER_NAME}</p>
            </div>
          </body>
          </html>
        `,
      }),
    });

    if (!emailResponse.ok) {
      const emailError = await emailResponse.json();
      console.error("Brevo email sending error:", emailError);
    }

    return NextResponse.json({
      success: true,
      message: "Đăng ký thành công! Bài học đầu tiên đã được gửi đến email của bạn.",
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { success: false, message: "Có lỗi xảy ra, vui lòng thử lại sau" },
      { status: 500 }
    );
  }
}
