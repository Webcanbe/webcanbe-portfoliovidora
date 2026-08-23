(() => {
  const common = {
    "Home": "홈", "Results": "프로젝트", "Process": "프로세스", "Why  Us?": "프로젝트 방향", "Why Us?": "프로젝트 방향", "FAQs": "자주 묻는 질문", "Book Call": "문의하기",
    "NAVIGATION": "메뉴", "SOCIALS": "프로젝트 문의", "CONTACT": "안내", "Built for creators who take growth seriously.": "콘텐츠 운영과 성장 흐름을 설계하는 프로젝트입니다.",
    "Trusted by 1000+ creators": "콘텐츠 운영을 위한 데모 프로젝트", "Book a Free Strategy Call": "프로젝트 문의", "See How It Works": "진행 방식 보기",
    "Worked with creators across several niches": "다양한 콘텐츠 카테고리를 위한 운영 사례", "CTR Growth": "클릭 흐름 개선", "Watch Time Growth": "시청 흐름 설계", "Consistent Upload System": "일관된 발행 구조",
    "Tech Creator": "테크 콘텐츠", "Beauty Creator": "뷰티 콘텐츠", "Fitness Creator": "피트니스 콘텐츠", "Infotainment Creator": "인포테인먼트 콘텐츠", "EDucation Creator": "교육 콘텐츠",
    "Strategy Call": "방향 설정", "Growth Blueprint": "운영 설계", "Execution": "실행과 점검", "Scale": "다음 단계",
    "No consistency burnout": "지속 가능한 운영", "Data-Driven Decisions": "데이터를 읽는 기준", "Built for retention & CTR": "시청 유지와 클릭 흐름", "Creator-first support": "명확한 협업 방식", "No fluff.": "불필요한 약속 없이.",
    "Go back to Home": "홈으로 돌아가기", "Submit": "문의 보내기", "Full Name": "이름", "Email": "이메일", "Channel Name": "채널 또는 프로젝트명", "Tell us about your channel": "프로젝트에 대해 간단히 알려주세요",
    "hello@vidora.co": "문의 페이지에서 남겨주세요", "+910123456789": "", "#21, North Street, Velachery Chennai": ""
  };

  const home = {
    "We Build Your YouTube Channel, Strategically.": "유튜브 채널의 흐름을 설계합니다.",
    "We Build YouTube Channels That Actually Grow.": "콘텐츠의 다음 장면을 설계합니다.",
    "VIDORA is a YouTube channel management agency helping creators and brands grow faster, smarter, and sustainably—without burning out or guessing what works.": "VIDORA는 콘텐츠 운영의 흐름과 화면 경험을 함께 살피는 포트폴리오 데모 프로젝트입니다.",
    "End-to-End YouTube Growth. Zero Guesswork. Most channels fail because of bad strategy, inconsistent execution, and poor optimization. VIDORA fixes that. We don’t just “manage” channels—we build growth systems.": "콘텐츠 기획부터 발행 흐름, 화면의 인상까지. 채널이 오래 이어질 수 있는 기준을 하나씩 설계합니다.",
    "Built for Creators Across Niches": "다양한 콘텐츠를 위한 운영 방식",
    "Our Process": "진행 방식", "Why Creators Choose Us": "프로젝트의 기준", "What creators say after working with us.": "프로젝트를 설명하는 목소리",
    "From tech and beauty to fitness and personal brands, our growth systems adapt to any niche with a real audience and long-term potential.": "콘텐츠의 결을 읽고, 채널마다 다른 운영 흐름을 설계하는 포트폴리오 프로젝트입니다.",
    "A simple, repeatable process designed to remove guesswork and build consistent YouTube growth.": "막연한 감 대신, 콘텐츠 운영의 흐름을 차분히 정리하는 과정입니다.",
    "We understand your niche, goals, and current bottlenecks.": "콘텐츠의 성격과 현재의 고민을 함께 살핍니다.",
    "Clear plan covering content, optimization, and scale.": "콘텐츠, 화면, 발행 흐름을 한 장의 계획으로 정리합니다.",
    "We manage, track, improve—every week.": "실행 후에는 반응을 살피고 다음 선택을 다듬습니다.",
    "More reach. More authority. More revenue.": "더 오래 이어갈 수 있는 다음 장면을 만듭니다.",
    "VIDORA replaces guesswork with clear strategy, consistent execution, and performance-led optimization.": "VIDORA는 콘텐츠의 방향과 화면, 운영의 리듬을 하나의 경험으로 정리합니다.",
    "Proven growth Systems": "콘텐츠 운영의 기본", "Strategy, execution, and optimization working together.": "방향 설정부터 실행 점검까지 연결합니다.",
    "Every Move is backed by performance metrics": "모든 선택에는 살펴볼 근거가 있습니다.", "Optimized for how youtube actually works": "시청자가 머무는 흐름을 기준으로 설계합니다.",
    "Every Move is backed by perfromance metrics": "모든 선택에는 살펴볼 근거가 있습니다.",
    "Systems that keep channels active and predictable.": "무리 없이 이어갈 수 있는 발행 리듬을 만듭니다.", "Clear feedback. No ghosting.": "과정은 명확하게, 피드백은 솔직하게.",
    "Trusted by creators who value systems over shortcuts.": "빠른 답보다 오래 갈 기준을 찾는 프로젝트입니다.", "Connect to Content": "콘텐츠로 이어지는 흐름",
    "Answers to the most common questions—so you know exactly how we work.": "프로젝트의 맥락과 진행 방식을 간단히 안내합니다.",
    "Do you guarantee views or subscribers?": "실제 성과를 보장하나요?", "Who is this service for?": "이 페이지는 어떤 프로젝트인가요?", "Do you create videos for us?": "실제 서비스를 제공하나요?", "How long does it take to see results?": "프로젝트의 결과는 언제 확인할 수 있나요?", "What niches do you work with?": "어떤 콘텐츠를 다루나요?",
    "Stop guessing. Stop burning time. Let’s build your channel the right way.": "콘텐츠의 다음 장면을 함께 살펴보세요."
    ,"Ready to Grow on YouTube—For Real?": "콘텐츠의 다음 장면을 준비하세요.",
    "Stop guessing. Stop burning time. Let’s build your channel the right way.": "막연한 반복 대신, 흐름을 정리해 보세요.",
    "• Education": "• 교육", "• Fitness": "• 피트니스", "• Podcasts": "• 팟캐스트", "• Personal Brands": "• 퍼스널 브랜딩", "• Businesses": "• 브랜드 콘텐츠",
    "“We finally stopped guessing.”": "“이제 무엇부터 할지 선명해졌어요.”", "VIDORA brought structure to our YouTube channel. Clear strategy, consistent execution, and weekly insights that actually made sense. Views didn’t spike overnight—but growth became predictable. That’s what mattered.": "콘텐츠의 방향과 발행 흐름이 정리되니, 매번 새로 고민하는 시간이 줄었습니다. 이 페이지는 그런 과정을 보여 주기 위한 데모입니다.",
    "“This feels like a system, not a service.”": "“서비스보다 흐름에 가까웠어요.”", "What I liked most was how organized everything was—from content planning to optimization. I could focus on creating while they handled the growth side. No fluff, no false promises.": "기획부터 화면의 인상까지 연결된 기준이 인상적이었습니다. 실제 고객 경험을 뜻하지 않는 프로젝트 소개용 문구입니다.",
    "“Consistency without burnout.”": "“무리하지 않아도 이어갈 수 있었어요.”", "Before VIDORA, uploading felt chaotic. Now there’s a clear process and realistic schedule. My channel feels under control, and performance has steadily improved.": "발행을 앞두고 흔들리던 흐름을 차분히 정리하는 과정을 담은 데모 카피입니다.",
    "“They actually understand how YouTube works.”": "“콘텐츠의 결을 이해하는 방식.”", "Titles, thumbnails, retention—everything was backed by data, not opinions. The weekly reviews helped me see what was working and what wasn’t.": "제목과 썸네일, 시청 흐름을 함께 살피는 기준을 보여 주기 위한 예시입니다.",
    "“No chasing. No confusion.”": "“쫓아가지 않아도, 흐름은 남아요.”", "Communication was clear, feedback was honest, and expectations were realistic. It’s rare to find an agency that’s this transparent.": "명확한 과정과 솔직한 피드백이라는 프로젝트의 태도를 표현한 데모 문구입니다.",
    "Answers to the most common questions—so you know exactly how we work.": "프로젝트의 맥락과 진행 방식을 간단히 안내합니다."
  };

  const contact = {
    "Let's talk about your channel and where you want to grow.": "프로젝트에 대해 이야기해 주세요.",
    "Let's talk about your channel": "프로젝트에 대해 이야기해 주세요.",
    "Contact VIDORA | Book a YouTube Strategy Call": "VIDORA | 프로젝트 문의"
  };

  const notFound = { "Page not found. The page you're looking for doesn't exist.": "페이지를 찾을 수 없습니다. 주소를 다시 확인해 주세요." };

  const terms = {
    "Terms & Conditions": "이용 안내", "Welcome to VIDORA. By accessing our website or using our services, you agree to the following terms. If you do not agree, please do not use our services.": "이 페이지는 포트폴리오 목적으로 구성된 데모 사이트입니다. 아래 내용은 페이지 이용에 관한 안내입니다.",
    "1. Services": "1. 페이지 안내", "2. Client Responsibilities": "2. 이용 시 유의 사항", "3. No Guarantees": "3. 데모 페이지의 범위", "4. Payments": "4. 결제 안내", "5. Intellectual Property": "5. 저작권", "6. Communication": "6. 문의", "7. Termination": "7. 페이지 변경", "8. Limitation of Liability": "8. 책임의 범위", "9. Third-Party Platforms": "9. 외부 리소스", "10. Updates to Terms": "10. 안내 변경", "11. Contact": "11. 문의",
    "VIDORA provides YouTube channel management, strategy, and optimization services. We help improve content performance, consistency, and growth through structured systems.": "VIDORA는 유튜브 콘텐츠 운영의 흐름을 주제로 구성한 포트폴리오형 데모 페이지입니다.",
    "We do not guarantee specific results such as views, subscribers, or revenue.": "이 페이지에 표시된 수치와 사례는 실제 성과나 고객 관계를 의미하지 않습니다.",
    "For any questions regarding these terms:": "페이지 관련 문의는 Contact 페이지를 이용해 주세요."
  };

  const normalize = text => text.replace(/\s+/g, " ").trim();
  function swapText(map) {
    document.querySelectorAll("body *").forEach(el => {
      if (el.children.length && !["H1", "H2", "H3", "P"].includes(el.tagName)) return;
      const key = normalize(el.textContent);
      if (Object.prototype.hasOwnProperty.call(map, key)) el.textContent = map[key];
    });
  }
  function setMeta() {
    const page = location.pathname.includes("contact") ? "프로젝트 문의" : location.pathname.includes("terms") ? "이용 안내" : location.pathname.includes("404") ? "페이지를 찾을 수 없습니다" : "콘텐츠 운영 포트폴리오";
    const title = `VIDORA | ${page}`;
    const description = "콘텐츠 운영의 흐름과 화면 경험을 담은 VIDORA 포트폴리오 데모 프로젝트입니다.";
    document.title = title;
    [["meta[name=description]", description], ["meta[property='og:title']", title], ["meta[property='og:description']", description], ["meta[name='twitter:title']", title], ["meta[name='twitter:description']", description]].forEach(([selector, value]) => document.querySelectorAll(selector).forEach(el => el.setAttribute("content", value)));
    document.documentElement.lang = "ko";
  }
  function cleanLinks() {
    const social = [...document.querySelectorAll('a[href*="instagram.com"],a[href*="facebook.com"],a[href*="youtube.com"],a[href*="x.com"]')];
    social.forEach((a, i) => {
      const box = a.closest('[data-framer-component-type="RichTextContainer"]');
      if (i === 0) { a.href = "/contact-us"; a.textContent = "프로젝트 문의"; }
      else if (box) box.remove();
    });
    document.querySelectorAll('a[href="#465907804"], a[href="#"]').forEach(a => { a.href = "/contact-us"; });
  }
  function addDisclaimer() {
    if (document.querySelector('[data-vidora-disclaimer]')) return;
    const footer = document.querySelector("footer");
    if (!footer) return;
    const note = document.createElement("p");
    note.dataset.vidoraDisclaimer = "true";
    note.textContent = "계약상 해당 프로젝트의 저작권 및 공개 권한은 소속 회사에 귀속되어 있어, 실제 작업물 대신 프로젝트와 직접적인 관련이 없는 데모 사이트를 사용했습니다.";
    note.style.cssText = "max-width:720px;margin:18px auto 0;padding:0 20px;color:#666;font:400 12px/1.55 Satoshi,Arial,sans-serif;text-align:center;";
    footer.append(note);
  }
  function localize() {
    setMeta();
    swapText(common);
    if (location.pathname === "/" || location.pathname.endsWith("index.html")) swapText(home);
    if (location.pathname.includes("contact")) swapText(contact);
    if (location.pathname.includes("terms")) swapText(terms);
    if (location.pathname.includes("404")) swapText(notFound);
    document.querySelectorAll('input[placeholder="Jane Smith"]').forEach(input => input.placeholder = "홍길동");
    document.querySelectorAll('input[placeholder="jane@framer.com"]').forEach(input => input.placeholder = "name@example.com");
    document.querySelectorAll('textarea[placeholder="Your message"]').forEach(input => input.placeholder = "프로젝트의 배경과 문의 내용을 적어주세요.");
    document.querySelectorAll("img[alt]").forEach((img, i) => img.alt = `VIDORA 콘텐츠 프로젝트 이미지 ${i + 1}`);
    cleanLinks(); addDisclaimer();
  }
  // Framer hydrates the exported markup after load; run after that pass so the
  // copy layer does not interfere with its existing motion and interactions.
  window.addEventListener("load", () => setTimeout(localize, 2500));
})();
