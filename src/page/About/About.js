import React from "react";
import classNames from "classnames/bind";
import { NavLink } from "react-router-dom";
import styles from "./About.module.css";

const cx = classNames.bind(styles);

function About() {
  return (
    <div className={cx("wrapper")}>
      <main className={cx("main")} role="main">
        <section className={cx("hero")}>
          <h1 className={cx("title")}>Giới thiệu về ACFC</h1>
          <p className={cx("subtitle")}>
            Nhà phân phối chính hãng các thương hiệu thời trang quốc tế hàng đầu tại Việt Nam
          </p>
        </section>

        <section className={cx("content")}>
          <div className={cx("section")}>
            <h2 className={cx("section-title")}>Về chúng tôi</h2>
            <p>
              ACFC (Asia Commercial Fashion Company) là thành viên của tập đoàn IPPG, tự hào là nhà phân phối chính hãng các thương hiệu thời trang quốc tế hàng đầu tại Việt Nam. Với sứ mệnh mang đến những trải nghiệm thời trang đẳng cấp, chúng tôi cung cấp các sản phẩm từ các thương hiệu nổi tiếng toàn cầu, đảm bảo chất lượng và phong cách phù hợp với thị hiếu của khách hàng Việt Nam.
            </p>
            <p>
              Thành lập từ năm [năm thành lập], ACFC đã xây dựng một hệ thống cửa hàng rộng khắp, mang đến sự tiện lợi và dịch vụ chuyên nghiệp cho khách hàng. Chúng tôi không ngừng nỗ lực để trở thành cầu nối giữa thời trang thế giới và người tiêu dùng Việt Nam.
            </p>
            <NavLink to="/stores" className={cx("cta-link")}>
              Khám phá hệ thống cửa hàng
            </NavLink>
          </div>

          <div className={cx("section")}>
            <h2 className={cx("section-title")}>Sứ mệnh của chúng tôi</h2>
            <p>
              Tại ACFC, chúng tôi cam kết mang đến những sản phẩm thời trang chất lượng cao, phong cách đa dạng và dịch vụ khách hàng xuất sắc. Chúng tôi tin rằng thời trang không chỉ là quần áo, mà còn là cách thể hiện cá tính và phong cách sống. Sứ mệnh của ACFC là truyền cảm hứng và đồng hành cùng khách hàng trong hành trình định hình phong cách riêng của họ.
            </p>
          </div>

          <div className={cx("section")}>
            <h2 className={cx("section-title")}>Giá trị cốt lõi</h2>
            <ul className={cx("values-list")}>
              <li>
                <strong>Chất lượng:</strong> Chỉ cung cấp các sản phẩm chính hãng từ các thương hiệu quốc tế uy tín.
              </li>
              <li>
                <strong>Khách hàng là trung tâm:</strong> Đặt trải nghiệm và sự hài lòng của khách hàng lên hàng đầu.
              </li>
              <li>
                <strong>Đổi mới:</strong> Luôn cập nhật xu hướng thời trang mới nhất để đáp ứng nhu cầu thị trường.
              </li>
              <li>
                <strong>Cộng đồng:</strong> Góp phần xây dựng cộng đồng thời trang bền vững và sáng tạo tại Việt Nam.
              </li>
            </ul>
          </div>
        </section>
      </main>
    </div>
  );
}

export default About;