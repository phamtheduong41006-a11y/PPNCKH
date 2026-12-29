/**
 * Sơ đồ SVG vector tái dựng trung thực các mô hình lý thuyết trong Đề 1–4, Câu 5.
 */
window.PPR = window.PPR || {};

window.PPR.Diagrams = {
  render(diagramId) {
    const svg = this.map[diagramId];
    return svg || "";
  },

  map: {
    // Đề 1 - Câu 5: Chất lượng DV / Giá cả -> Hài lòng; Hình ảnh TH / An toàn -> Niềm tin;
    // Hài lòng & Niềm tin -> Lòng trung thành -> Truyền miệng; Thu nhập -> mũi tên (Hài lòng->Trung thành); Độ tuổi -> mũi tên (Niềm tin->Trung thành)
    "d1-q5": `
      <svg viewBox="0 0 760 280" class="diagram-svg" role="img" aria-label="Sơ đồ mô hình nghiên cứu Đề 1 Câu 5">
        <defs>
          <marker id="arr-d1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#1e3a5f"></path>
          </marker>
          <marker id="arr-mod-d1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#c2410c"></path>
          </marker>
        </defs>
        <!-- Left boxes -->
        <rect x="16" y="28" width="160" height="44" rx="8" fill="#eff6ff" stroke="#1e3a5f" stroke-width="1.6"/>
        <text x="96" y="54" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Chất lượng dịch vụ</text>
        <rect x="16" y="84" width="160" height="44" rx="8" fill="#eff6ff" stroke="#1e3a5f" stroke-width="1.6"/>
        <text x="96" y="110" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Giá cả cảm nhận</text>

        <rect x="16" y="156" width="160" height="44" rx="8" fill="#eff6ff" stroke="#1e3a5f" stroke-width="1.6"/>
        <text x="96" y="182" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Hình ảnh thương hiệu</text>
        <rect x="16" y="212" width="160" height="44" rx="8" fill="#eff6ff" stroke="#1e3a5f" stroke-width="1.6"/>
        <text x="96" y="238" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Độ an toàn</text>

        <!-- Middle mediator 1 -->
        <rect x="236" y="56" width="128" height="44" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>
        <text x="300" y="82" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Sự hài lòng</text>

        <rect x="236" y="184" width="128" height="44" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>
        <text x="300" y="210" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Niềm tin</text>

        <!-- Moderators -->
        <rect x="366" y="10" width="96" height="32" rx="16" fill="#fff7ed" stroke="#c2410c" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="414" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9a3412">Thu nhập</text>

        <rect x="366" y="238" width="96" height="32" rx="16" fill="#fff7ed" stroke="#c2410c" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="414" y="258" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9a3412">Độ tuổi</text>

        <!-- Mediator 2 / Loyalty -->
        <rect x="462" y="118" width="128" height="48" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>
        <text x="526" y="146" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Lòng trung thành</text>

        <!-- Outcome -->
        <rect x="634" y="118" width="112" height="48" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="1.8"/>
        <text x="690" y="146" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e1b4b">Truyền miệng</text>

        <!-- Causal arrows -->
        <line x1="176" y1="50" x2="234" y2="72" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#arr-d1)"/>
        <line x1="176" y1="106" x2="234" y2="86" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#arr-d1)"/>
        <line x1="176" y1="178" x2="234" y2="200" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#arr-d1)"/>
        <line x1="176" y1="234" x2="234" y2="214" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#arr-d1)"/>

        <line x1="364" y1="78" x2="462" y2="132" stroke="#1e3a5f" stroke-width="1.7" marker-end="url(#arr-d1)"/>
        <line x1="364" y1="206" x2="462" y2="152" stroke="#1e3a5f" stroke-width="1.7" marker-end="url(#arr-d1)"/>
        <line x1="590" y1="142" x2="632" y2="142" stroke="#1e3a5f" stroke-width="1.8" marker-end="url(#arr-d1)"/>

        <!-- Moderator arrows hitting paths -->
        <line x1="414" y1="42" x2="414" y2="102" stroke="#c2410c" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#arr-mod-d1)"/>
        <line x1="414" y1="238" x2="414" y2="181" stroke="#c2410c" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#arr-mod-d1)"/>
      </svg>
    `,

    // Đề 2 - Câu 5: Thương hiệu -> Niềm tin -> Ý định mua
    "d2-q5": `
      <svg viewBox="0 0 640 120" class="diagram-svg" role="img" aria-label="Sơ đồ mô hình nghiên cứu Đề 2 Câu 5">
        <defs>
          <marker id="arr-d2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#1e3a5f"></path>
          </marker>
        </defs>
        <rect x="40" y="34" width="144" height="52" rx="8" fill="#eff6ff" stroke="#1e3a5f" stroke-width="1.7"/>
        <text x="112" y="65" text-anchor="middle" font-size="13.5" font-weight="600" fill="#0f172a">Thương hiệu</text>

        <rect x="248" y="34" width="144" height="52" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.7"/>
        <text x="320" y="65" text-anchor="middle" font-size="13.5" font-weight="600" fill="#0f172a">Niềm tin</text>

        <rect x="456" y="34" width="144" height="52" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="1.8"/>
        <text x="528" y="65" text-anchor="middle" font-size="13.5" font-weight="700" fill="#1e1b4b">Ý định mua</text>

        <line x1="184" y1="60" x2="246" y2="60" stroke="#1e3a5f" stroke-width="1.8" marker-end="url(#arr-d2)"/>
        <line x1="392" y1="60" x2="454" y2="60" stroke="#1e3a5f" stroke-width="1.8" marker-end="url(#arr-d2)"/>
      </svg>
    `,

    // Đề 3 - Câu 5: Quảng cáo/Khuyến mãi -> Nhận biết; Truyền miệng/Người ảnh hưởng -> Thái độ;
    // Nhận biết & Thái độ -> Ý định mua -> Hành vi mua; Thu nhập -> path(Nhận biết->Ý định mua); Giới tính -> path(Thái độ->Ý định mua)
    "d3-q5": `
      <svg viewBox="0 0 760 280" class="diagram-svg" role="img" aria-label="Sơ đồ mô hình nghiên cứu Đề 3 Câu 5">
        <defs>
          <marker id="arr-d3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#1e3a5f"></path>
          </marker>
          <marker id="arr-mod-d3" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#c2410c"></path>
          </marker>
        </defs>
        <rect x="16" y="28" width="160" height="44" rx="8" fill="#eff6ff" stroke="#1e3a5f" stroke-width="1.6"/>
        <text x="96" y="54" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Quảng cáo</text>
        <rect x="16" y="84" width="160" height="44" rx="8" fill="#eff6ff" stroke="#1e3a5f" stroke-width="1.6"/>
        <text x="96" y="110" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Khuyến mãi</text>

        <rect x="16" y="156" width="160" height="44" rx="8" fill="#eff6ff" stroke="#1e3a5f" stroke-width="1.6"/>
        <text x="96" y="182" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Truyền miệng</text>
        <rect x="16" y="212" width="160" height="44" rx="8" fill="#eff6ff" stroke="#1e3a5f" stroke-width="1.6"/>
        <text x="96" y="238" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Người ảnh hưởng</text>

        <rect x="236" y="56" width="128" height="44" rx="8" fill="#fef3c7" stroke="#b45309" stroke-width="1.8"/>
        <text x="300" y="82" text-anchor="middle" font-size="12.5" font-weight="700" fill="#78350f">Nhận biết</text>

        <rect x="236" y="184" width="128" height="44" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>
        <text x="300" y="210" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Thái độ</text>

        <rect x="366" y="10" width="96" height="32" rx="16" fill="#fff7ed" stroke="#c2410c" stroke-width="1.7" stroke-dasharray="4 3"/>
        <text x="414" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9a3412">Thu nhập</text>

        <rect x="366" y="238" width="96" height="32" rx="16" fill="#fff7ed" stroke="#c2410c" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="414" y="258" text-anchor="middle" font-size="11.5" font-weight="700" fill="#9a3412">Giới tính</text>

        <rect x="462" y="118" width="128" height="48" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>
        <text x="526" y="146" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Ý định mua</text>

        <rect x="634" y="118" width="112" height="48" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="1.8"/>
        <text x="690" y="146" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e1b4b">Hành vi mua</text>

        <line x1="176" y1="50" x2="234" y2="72" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#arr-d3)"/>
        <line x1="176" y1="106" x2="234" y2="86" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#arr-d3)"/>
        <line x1="176" y1="178" x2="234" y2="200" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#arr-d3)"/>
        <line x1="176" y1="234" x2="234" y2="214" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#arr-d3)"/>

        <line x1="364" y1="78" x2="462" y2="132" stroke="#1e3a5f" stroke-width="1.7" marker-end="url(#arr-d3)"/>
        <line x1="364" y1="206" x2="462" y2="152" stroke="#1e3a5f" stroke-width="1.7" marker-end="url(#arr-d3)"/>
        <line x1="590" y1="142" x2="632" y2="142" stroke="#1e3a5f" stroke-width="1.8" marker-end="url(#arr-d3)"/>

        <line x1="414" y1="42" x2="414" y2="102" stroke="#c2410c" stroke-width="1.7" stroke-dasharray="4 3" marker-end="url(#arr-mod-d3)"/>
        <line x1="414" y1="238" x2="414" y2="181" stroke="#c2410c" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#arr-mod-d3)"/>
      </svg>
    `,

    // Đề 4 - Câu 5: Thái độ <-> Chuẩn chủ quan -> Niềm tin; Kiến thức <-> Kinh nghiệm -> Kiểm soát hành vi;
    // Niềm tin & Kiểm soát hành vi -> Ý định -> Hành vi
    "d4-q5": `
      <svg viewBox="0 0 760 280" class="diagram-svg" role="img" aria-label="Sơ đồ mô hình nghiên cứu Đề 4 Câu 5">
        <defs>
          <marker id="arr-d4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#1e3a5f"></path>
          </marker>
          <marker id="arr-corr-d4" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#6d28d9"></path>
          </marker>
        </defs>
        <rect x="40" y="22" width="144" height="42" rx="8" fill="#eff6ff" stroke="#1e3a5f" stroke-width="1.6"/>
        <text x="112" y="48" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Thái độ</text>

        <rect x="40" y="88" width="144" height="42" rx="8" fill="#eff6ff" stroke="#1e3a5f" stroke-width="1.6"/>
        <text x="112" y="114" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Chuẩn chủ quan</text>

        <rect x="40" y="154" width="144" height="42" rx="8" fill="#eff6ff" stroke="#1e3a5f" stroke-width="1.6"/>
        <text x="112" y="180" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Kiến thức</text>

        <rect x="40" y="220" width="144" height="42" rx="8" fill="#eff6ff" stroke="#1e3a5f" stroke-width="1.6"/>
        <text x="112" y="246" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Kinh nghiệm</text>

        <!-- Double-headed correlation arrows -->
        <path d="M36,44 Q12,76 36,108" fill="none" stroke="#6d28d9" stroke-width="1.8" marker-start="url(#arr-corr-d4)" marker-end="url(#arr-corr-d4)"/>
        <path d="M36,176 Q12,208 36,240" fill="none" stroke="#6d28d9" stroke-width="1.8" marker-start="url(#arr-corr-d4)" marker-end="url(#arr-corr-d4)"/>

        <rect x="242" y="54" width="136" height="46" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>
        <text x="310" y="81" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Niềm tin</text>

        <rect x="242" y="184" width="136" height="46" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>
        <text x="310" y="211" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Kiểm soát hành vi</text>

        <rect x="452" y="118" width="120" height="48" rx="8" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.6"/>
        <text x="512" y="146" text-anchor="middle" font-size="12.5" font-weight="600" fill="#0f172a">Ý định</text>

        <rect x="624" y="118" width="116" height="48" rx="8" fill="#eef2ff" stroke="#3730a3" stroke-width="1.8"/>
        <text x="682" y="146" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1e1b4b">Hành vi</text>

        <line x1="184" y1="44" x2="240" y2="68" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#arr-d4)"/>
        <line x1="184" y1="108" x2="240" y2="86" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#arr-d4)"/>
        <line x1="184" y1="176" x2="240" y2="198" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#arr-d4)"/>
        <line x1="184" y1="240" x2="240" y2="216" stroke="#1e3a5f" stroke-width="1.6" marker-end="url(#arr-d4)"/>

        <line x1="378" y1="77" x2="450" y2="132" stroke="#1e3a5f" stroke-width="1.7" marker-end="url(#arr-d4)"/>
        <line x1="378" y1="207" x2="450" y2="152" stroke="#1e3a5f" stroke-width="1.7" marker-end="url(#arr-d4)"/>
        <line x1="572" y1="142" x2="622" y2="142" stroke="#1e3a5f" stroke-width="1.8" marker-end="url(#arr-d4)"/>
      </svg>
    `
  }
};
