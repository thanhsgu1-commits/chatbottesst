const COZE_PAT_TOKEN = 'pat_P4ryfFuYZR0HWAOErGNwwE3d56ESf4tKXMTvhww7inI9tC4v8KKJVxpahbTld1Td';

/**
 * Khởi tạo Coze WebChat SDK
 */
function initCozeWebChat() {
  if (typeof CozeWebSDK === 'undefined') {
    console.error('CozeWebSDK chưa được tải.');
    return;
  }

  window.cozeWebChatInstance = new CozeWebSDK.WebChatClient({
    config: {
      type: 'bot',
      bot_id: '7690525846700769285',
      isIframe: false,
    },
    auth: {
      type: 'token',
      token: COZE_PAT_TOKEN,
      onRefreshToken: async () => COZE_PAT_TOKEN,
      // Cho phép dùng PAT token trong browser (mặc định SDK chặn vì lý do bảo mật)
      allowPersonalAccessTokenInBrowser: true,
    },
    userInfo: {
      id: 'user',
      url: 'https://sf-coze-web-cdn.coze.com/obj/eden-sg/lm-lgvj/ljhwZthlaukjlkulzlp/coze/coze-logo.png',
      nickname: 'Tôi',
    },
    ui: {
      base: {
        icon: 'https://sf-coze-web-cdn.coze.com/obj/eden-sg/lm-lgvj/ljhwZthlaukjlkulzlp/coze/chatsdk-logo.png',
        layout: 'pc',
        lang: 'en',
        zIndex: 1000,
      },
      header: {
        isShow: true,
        isNeedClose: true,
      },
      asstBtn: {
        isNeed: true,
      },
      footer: {
        isShow: true,
        expressionText: 'Powered by ... Nhóm high',
      },
      chatBot: {
        title: 'Trợ lý ảo thư viện',
        uploadable: false,
        width: 390,
      },
    },
  });
}

/**
 * Hiển thị Popup / Banner Thông báo cực ấn tượng
 * Nhắc nhở: Đây là web demo minh họa Chatbot, không phải web chính thức của Thư viện SGU
 */
function initDemoDisclaimerModal() {
  // Tránh render trùng lặp nếu gọi nhiều lần
  if (document.getElementById('sgu-disclaimer-overlay')) return;

  // 1. Chèn CSS hiện đại với Glassmorphism, Neon Glow & Animation
  const style = document.createElement('style');
  style.id = 'sgu-disclaimer-style';
  style.innerHTML = `
    @keyframes sguFadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
    @keyframes sguScaleUp {
      0% { opacity: 0; transform: scale(0.85) translateY(20px); }
      100% { opacity: 1; transform: scale(1) translateY(0); }
    }
    @keyframes sguPulseGlow {
      0%, 100% { box-shadow: 0 0 25px rgba(37, 99, 235, 0.45), 0 0 50px rgba(59, 130, 246, 0.2); }
      50% { box-shadow: 0 0 35px rgba(147, 51, 234, 0.55), 0 0 70px rgba(168, 85, 247, 0.3); }
    }
    @keyframes sguFloat {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      50% { transform: translateY(-6px) rotate(2deg); }
    }
    @keyframes sguBadgePulse {
      0%, 100% { transform: scale(1); opacity: 0.9; }
      50% { transform: scale(1.05); opacity: 1; }
    }

    #sgu-disclaimer-overlay {
      position: fixed;
      inset: 0;
      z-index: 999999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      background: rgba(10, 15, 30, 0.75);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      animation: sguFadeIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    }

    #sgu-disclaimer-card {
      position: relative;
      width: 100%;
      max-width: 540px;
      background: linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(243, 246, 255, 0.94) 100%);
      border-radius: 24px;
      padding: 32px 28px 26px 28px;
      border: 1px solid rgba(255, 255, 255, 0.8);
      box-shadow: 0 25px 60px -15px rgba(0, 0, 0, 0.35), 0 0 30px rgba(59, 130, 246, 0.25);
      animation: sguScaleUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards, sguPulseGlow 4s infinite ease-in-out;
      color: #1e293b;
      text-align: center;
      box-sizing: border-box;
    }

    .sgu-close-btn {
      position: absolute;
      top: 16px;
      right: 18px;
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: rgba(226, 232, 240, 0.7);
      border: none;
      font-size: 20px;
      font-weight: 500;
      line-height: 1;
      color: #64748b;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
    }
    .sgu-close-btn:hover {
      background: #ef4444;
      color: #ffffff;
      transform: rotate(90deg);
    }

    .sgu-bot-icon-wrapper {
      width: 76px;
      height: 76px;
      margin: 0 auto 16px;
      border-radius: 22px;
      background: linear-gradient(135deg, #2563eb, #7c3aed);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 10px 25px rgba(99, 102, 241, 0.45);
      animation: sguFloat 3s ease-in-out infinite;
      color: white;
    }
    .sgu-bot-icon-wrapper svg {
      width: 44px;
      height: 44px;
      fill: currentColor;
    }

    .sgu-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 5px 14px;
      border-radius: 9999px;
      background: linear-gradient(90deg, rgba(239, 68, 68, 0.12), rgba(249, 115, 22, 0.15));
      border: 1px solid rgba(239, 68, 68, 0.3);
      color: #dc2626;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.5px;
      text-transform: uppercase;
      margin-bottom: 12px;
      animation: sguBadgePulse 2s infinite ease-in-out;
    }

    .sgu-badge-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #ef4444;
      box-shadow: 0 0 8px #ef4444;
    }

    .sgu-modal-title {
      font-size: 24px;
      font-weight: 800;
      margin: 0 0 10px 0;
      color: #0f172a;
      letter-spacing: -0.5px;
      line-height: 1.3;
    }
    .sgu-modal-title span {
      background: linear-gradient(135deg, #1d4ed8, #7c3aed);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .sgu-modal-desc {
      font-size: 14.5px;
      line-height: 1.6;
      color: #475569;
      margin: 0 0 16px 0;
      text-align: center;
    }

    .sgu-warning-box {
      background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);
      border: 1.5px dashed #f59e0b;
      border-radius: 16px;
      padding: 14px 16px;
      margin-bottom: 22px;
      text-align: left;
      font-size: 13.5px;
      color: #92400e;
      display: flex;
      align-items: flex-start;
      gap: 10px;
      line-height: 1.5;
    }
    .sgu-warning-box svg {
      width: 22px;
      height: 22px;
      flex-shrink: 0;
      fill: #f59e0b;
      margin-top: 1px;
    }

    .sgu-actions-group {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    .sgu-btn-primary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      padding: 14px 20px;
      background: linear-gradient(135deg, #2563eb 0%, #4f46e5 100%);
      color: #ffffff;
      font-size: 15px;
      font-weight: 700;
      border: none;
      border-radius: 14px;
      cursor: pointer;
      box-shadow: 0 10px 20px -5px rgba(37, 99, 235, 0.45);
      transition: all 0.25s ease;
      text-decoration: none;
    }
    .sgu-btn-primary:hover {
      background: linear-gradient(135deg, #1d4ed8 0%, #4338ca 100%);
      transform: translateY(-2px);
      box-shadow: 0 14px 24px -5px rgba(37, 99, 235, 0.55);
      color: #ffffff;
    }

    .sgu-btn-secondary {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      width: 100%;
      padding: 11px 18px;
      background: #f1f5f9;
      color: #334155;
      font-size: 13.5px;
      font-weight: 600;
      border: 1px solid #cbd5e1;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.2s ease;
      text-decoration: none;
    }
    .sgu-btn-secondary:hover {
      background: #e2e8f0;
      color: #0f172a;
      border-color: #94a3b8;
    }

    .sgu-floating-banner {
      position: fixed;
      bottom: 20px;
      left: 20px;
      z-index: 9999;
      background: rgba(15, 23, 42, 0.9);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      color: #f8fafc;
      padding: 8px 16px;
      border-radius: 9999px;
      font-size: 12.5px;
      display: flex;
      align-items: center;
      gap: 8px;
      box-shadow: 0 8px 20px rgba(0,0,0,0.25);
      border: 1px solid rgba(255,255,255,0.15);
      animation: sguFadeIn 0.5s ease;
    }
    .sgu-floating-banner a {
      color: #60a5fa;
      text-decoration: underline;
      font-weight: 600;
    }
  `;
  document.head.appendChild(style);

  // 2. Chèn cấu trúc HTML Modal
  const overlay = document.createElement('div');
  overlay.id = 'sgu-disclaimer-overlay';
  overlay.innerHTML = `
    <div id="sgu-disclaimer-card">
      <button class="sgu-close-btn" id="sgu-close-modal-btn" title="Đóng">✕</button>
      
      <div class="sgu-bot-icon-wrapper">
        <svg viewBox="0 0 24 24">
          <path d="M12 2a2 2 0 0 1 2 2c0 .74-.4 1.39-1 1.73V7h1a7 7 0 0 1 7 7h1a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-1v1a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1h1a7 7 0 0 1 7-7h1V5.73c-.6-.34-1-.99-1-1.73a2 2 0 0 1 2-2M7.5 13A1.5 1.5 0 0 0 6 14.5 1.5 1.5 0 0 0 7.5 16 1.5 1.5 0 0 0 9 14.5 1.5 1.5 0 0 0 7.5 13m9 0a1.5 1.5 0 0 0-1.5 1.5 1.5 1.5 0 0 0 1.5 1.5 1.5 1.5 0 0 0 1.5-1.5 1.5 1.5 0 0 0-1.5-1.5m-6 5.5v1h3v-1z"/>
        </svg>
      </div>

      <div class="sgu-badge">
        <span class="sgu-badge-dot"></span>
        Bản Thử Nghiệm Minh Họa
      </div>

      <h2 class="sgu-modal-title">
        Trợ Lý Ảo Thư Viện <span>(Cute Bot SGU)</span>
      </h2>

      <p class="sgu-modal-desc">
        Chào mừng bạn đến với trang giới thiệu & thử nghiệm giải pháp <b>Chatbot AI</b> hỗ trợ sinh viên tra cứu tài liệu và giải đáp thông tin.
      </p>

      <div class="sgu-warning-box">
        <svg viewBox="0 0 24 24">
          <path d="M12 2L1 21h22L12 2zm0 3.99L19.53 19H4.47L12 5.99zM11 10v4h2v-4h-2zm0 6v2h2v-2h-2z"/>
        </svg>
        <div>
          <b>Lưu ý quan trọng:</b><br/>
          Đây <b>KHÔNG PHẢI</b> là website chính thức của Thư viện Trường Đại học Sài Gòn (SGU). Đây là giao diện <b>mô phỏng / minh họa</b> nhằm mục đích nghiên cứu và trải nghiệm tính năng trợ lý ảo.
        </div>
      </div>

      <div class="sgu-actions-group">
        <button class="sgu-btn-primary" id="sgu-confirm-btn">
          ✨ Đã hiểu & Trải nghiệm Chatbot
        </button>
        <a class="sgu-btn-secondary" href="https://lib.sgu.edu.vn/" target="_blank" rel="noopener noreferrer">
          🌐 Truy cập Cổng Thư viện SGU chính thức
        </a>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  // 3. Xử lý đóng modal & tạo floating banner nhắc nhở nhẹ nhàng
  const closeModal = () => {
    overlay.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    overlay.style.opacity = '0';
    setTimeout(() => {
      overlay.remove();
      // Hiển thị một badge nhỏ cố định ở góc trái để người dùng luôn biết đây là web demo
      if (!document.getElementById('sgu-floating-banner')) {
        const miniBanner = document.createElement('div');
        miniBanner.id = 'sgu-floating-banner';
        miniBanner.className = 'sgu-floating-banner';
        miniBanner.innerHTML = `
          <span>⚠️ <i>Bản demo Chatbot SGU</i></span>
          <span style="opacity: 0.4">|</span>
          <a href="https://lib.sgu.edu.vn" target="_blank">Web chính thức</a>
        `;
        document.body.appendChild(miniBanner);
      }
      // Kích hoạt mở hoặc rung nhẹ nút Chatbot Coze ở góc dưới bên phải nếu có
      if (window.cozeWebChatInstance && typeof window.cozeWebChatInstance.showChatBot === 'function') {
        window.cozeWebChatInstance.showChatBot();
      }
    }, 250);
  };

  document.getElementById('sgu-close-modal-btn').addEventListener('click', closeModal);
  document.getElementById('sgu-confirm-btn').addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
}

// Khởi chạy khi DOM đã sẵn sàng
function initAll() {
  initCozeWebChat();
  initDemoDisclaimerModal();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAll);
} else {
  initAll();
}
