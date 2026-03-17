import React from "react";
import classNames from "classnames/bind";
import { NavLink } from "react-router-dom";
import styles from "./Footer.module.css";

const cx = classNames.bind(styles);

function Footer() {
  return (
    <footer className={cx("wrapper")} role="contentinfo">
      <div className={cx("container")}>
        <div className={cx("column", "company-info")}>
          <div className={cx("logo")}>
            <NavLink to="/" aria-label="Homepage">
              ACFC
            </NavLink>
          </div>
          <p className={cx("description")}>
            Nhà phân phối chính hãng các thương hiệu thời trang quốc tế hàng đầu Việt Nam.{" "}
            <NavLink to="/about" className={cx("inline-link")}>
              (Xem thêm)
            </NavLink>
          </p>
          <p className={cx("address")}>
            Lầu 12, tòa nhà Sonatus, 15 Đường Lê Thánh Tôn, Phường Bến Nghé, Quận 1, Thành phố Hồ Chí Minh, Việt Nam.
          </p>
          <p>Fax: +84 (28) 3825 6523</p>
          <p>1900 3038 (9:00-22:00)</p>
          <p>Thành viên thuộc tập đoàn IPPG</p>
        </div>

        <div className={cx("column", "about-section")}>
          <h3 className={cx("section-title")}>Về ACFC</h3>
          <ul className={cx("link-list")}>
            <li>
              <NavLink to="/about-acfc" className={cx("link")}>
                Giới thiệu ACFC
              </NavLink>
            </li>
            <li>
              <NavLink to="/loyalty-program" className={cx("link")}>
                Chương trình Khách Hàng Thân Thiết
              </NavLink>
            </li>
            <li>
              <NavLink to="/stores" className={cx("link")}>
                Hệ thống cửa hàng
              </NavLink>
            </li>
            <li>
              <NavLink to="/careers" className={cx("link")}>
                Tuyển dụng
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact-us" className={cx("link")}>
                Liên hệ với chúng tôi
              </NavLink>
            </li>
            <li>
              <NavLink to="/blog" className={cx("link")}>
                Blog
              </NavLink>
            </li>
          </ul>
        </div>

        <div className={cx("column", "support-section")}>
          <h3 className={cx("section-title")}>Hỗ trợ khách hàng</h3>
          <ul className={cx("link-list")}>
            <li>
              <NavLink to="/contact" className={cx("link")}>
                Thông tin liên hệ
              </NavLink>
            </li>
            <li>
              <NavLink to="/order-guide" className={cx("link")}>
                Hướng dẫn đặt hàng
              </NavLink>
            </li>
            <li>
              <NavLink to="/create-account" className={cx("link")}>
                Hướng dẫn tạo tài khoản thành viên
              </NavLink>
            </li>
            <li>
              <NavLink to="/activate-account" className={cx("link")}>
                Hướng dẫn kích hoạt tài khoản thành viên
              </NavLink>
            </li>
            <li>
              <NavLink to="/shipping-policy" className={cx("link")}>
                Chính sách giao hàng
              </NavLink>
            </li>
            <li>
              <NavLink to="/return-warranty" className={cx("link")}>
                Chính sách đổi hàng và bảo hành
              </NavLink>
            </li>
            <li>
              <NavLink to="/installment-policy" className={cx("link")}>
                Chính sách trả góp
              </NavLink>
            </li>
            <li>
              <NavLink to="/return-guide" className={cx("link")}>
                Hướng dẫn đổi hàng
              </NavLink>
            </li>
            <li>
              <NavLink to="/privacy-policy" className={cx("link")}>
                Chính sách bảo mật
              </NavLink>
            </li>
            <li>
              <NavLink to="/terms-of-service" className={cx("link")}>
                Điều khoản dịch vụ
              </NavLink>
            </li>
          </ul>
        </div>

        <div className={cx("column", "connect-section")}>
          <h3 className={cx("section-title")}>Kết nối với ACFC</h3>
          <p>Hotline: Giải đáp thắc mắc và khiếu nại</p>
          <p>1900 3038 (9:00 - 22:00)</p>
          <div className={cx("payment-methods")}>
            <h4 className={cx("subsection-title")}>Chấp nhận thanh toán</h4>
            <div className={cx("payment-icons")}>
              <img
                src="https://via.placeholder.com/50x30?text=Visa"
                alt="Visa"
                className={cx("payment-icon")}
              />
              <img
                src="https://via.placeholder.com/50x30?text=Mastercard"
                alt="Mastercard"
                className={cx("payment-icon")}
              />
            </div>
          </div>
          <div className={cx("transport-partners")}>
            <h4 className={cx("subsection-title")}>Đối tác vận chuyển</h4>
            <div className={cx("partner-icons")}>
              <img
                src="https://via.placeholder.com/50x30?text=Partner"
                alt="Transport Partner"
                className={cx("partner-icon")}
              />
            </div>
          </div>
          <div className={cx("app-download")}>
            <h4 className={cx("subsection-title")}>Tải App ACFC</h4>
            <div className={cx("app-links")}>
              <img
                src="https://via.placeholder.com/100x30?text=App+Store"
                alt="Download on App Store"
                className={cx("app-icon")}
              />
              <img
                src="https://via.placeholder.com/100x30?text=Google+Play"
                alt="Download on Google Play"
                className={cx("app-icon")}
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;