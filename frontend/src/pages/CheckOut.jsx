import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { nextStep, prevStep, clearCart } from "../features/cart/CartSlice";
import {
  ShoppingCart,
  MapPin,
  CreditCard,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Home,
  Package,
  Truck,
} from "lucide-react";

const CheckOut = () => {
  const dispatch = useDispatch();
  const step = useSelector((state) => state.cart.checkOutStatus);
  const { items, totalPrice, discount } = useSelector((state) => state.cart);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zipCode: "",
    paymentMethod: "card",
    cardNumber: "",
    cardName: "",
    expiryDate: "",
    cvv: "",
  });

  const steps = [
    { id: "CART", label: "Cart", icon: ShoppingCart },
    { id: "ADDRESS", label: "Address", icon: MapPin },
    { id: "PAYMENT", label: "Payment", icon: CreditCard },
    { id: "REVIEW", label: "Review", icon: Package },
    { id: "SUCCESS", label: "Success", icon: CheckCircle },
  ];

  const currentStepIndex = steps.findIndex((s) => s.id === step);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    dispatch(nextStep());
  };

  const handleBack = () => {
    dispatch(prevStep());
  };

  const handleGoHome = () => {
    dispatch(clearCart());
    window.location.href = "/";
  };

  return (
    <div
      style={{
        backgroundColor: "#f9fafb",
        minHeight: "100vh",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        {/* Header */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "48px",
          }}
        >
          <h2
            style={{
              fontSize: "32px",
              fontWeight: "700",
              color: "#111827",
              marginBottom: "8px",
            }}
          >
            Checkout
          </h2>
          <p
            style={{
              fontSize: "16px",
              color: "#6b7280",
            }}
          >
            Complete your purchase in a few easy steps
          </p>
        </div>

        {/* Stepper */}
        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            padding: "32px",
            marginBottom: "32px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              position: "relative",
            }}
          >
            {steps.map((s, index) => {
              const Icon = s.icon;
              const isActive = index === currentStepIndex;
              const isCompleted = index < currentStepIndex;

              return (
                <React.Fragment key={s.id}>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: "12px",
                      flex: 1,
                      zIndex: 2,
                    }}
                  >
                    <div
                      style={{
                        width: "56px",
                        height: "56px",
                        borderRadius: "50%",
                        backgroundColor: isCompleted
                          ? "#10b981"
                          : isActive
                          ? "#3b82f6"
                          : "#e5e7eb",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.3s ease",
                        boxShadow: isActive
                          ? "0 4px 12px rgba(59,130,246,0.3)"
                          : "none",
                      }}
                    >
                      <Icon
                        size={24}
                        color={isCompleted || isActive ? "#ffffff" : "#9ca3af"}
                      />
                    </div>
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: isActive ? "600" : "500",
                        color: isActive ? "#111827" : "#6b7280",
                        textAlign: "center",
                      }}
                    >
                      {s.label}
                    </span>
                  </div>

                  {index < steps.length - 1 && (
                    <div
                      style={{
                        flex: 1,
                        height: "3px",
                        backgroundColor:
                          index < currentStepIndex ? "#10b981" : "#e5e7eb",
                        position: "relative",
                        top: "-24px",
                        transition: "all 0.3s ease",
                      }}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "12px",
            padding: "40px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            minHeight: "400px",
          }}
        >
          {step === "CART" && (
            <div>
              <h3
                style={{
                  fontSize: "24px",
                  fontWeight: "700",
                  color: "#111827",
                  marginBottom: "24px",
                }}
              >
                Review Your Cart
              </h3>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                {items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "16px",
                      padding: "16px",
                      backgroundColor: "#f9fafb",
                      borderRadius: "8px",
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "contain",
                        backgroundColor: "#ffffff",
                        borderRadius: "6px",
                        padding: "8px",
                      }}
                    />
                    <div style={{ flex: 1 }}>
                      <h4
                        style={{
                          fontSize: "14px",
                          fontWeight: "600",
                          color: "#111827",
                          marginBottom: "4px",
                        }}
                      >
                        {item.title}
                      </h4>
                      <p
                        style={{
                          fontSize: "13px",
                          color: "#6b7280",
                          margin: 0,
                        }}
                      >
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <span
                      style={{
                        fontSize: "16px",
                        fontWeight: "700",
                        color: "#111827",
                      }}
                    >
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
                <div
                  style={{
                    marginTop: "16px",
                    paddingTop: "16px",
                    borderTop: "2px solid #e5e7eb",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: "20px",
                      fontWeight: "700",
                      color: "#111827",
                    }}
                  >
                    <span>Total:</span>
                    <span>₹{(totalPrice - (discount || 0)).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === "ADDRESS" && (
            <div>
              <h3
                style={{
                  fontSize: "24px",
                  fontWeight: "700",
                  color: "#111827",
                  marginBottom: "8px",
                }}
              >
                Delivery Address
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  color: "#6b7280",
                  marginBottom: "32px",
                }}
              >
                Enter the address where you'd like your order delivered
              </p>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "20px",
                }}
              >
                <div style={{ gridColumn: "1 / -1" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "14px",
                      fontWeight: "600",
                      color: "#374151",
                      marginBottom: "8px",
                    }}
                  >
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      fontSize: "14px",
                      outline: "none",
                      transition: "all 0.2s ease",
                    }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "14px",
                      fontWeight: "600",
                      color: "#374151",
                      marginBottom: "8px",
                    }}
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      fontSize: "14px",
                      outline: "none",
                    }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "14px",
                      fontWeight: "600",
                      color: "#374151",
                      marginBottom: "8px",
                    }}
                  >
                    Phone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 98765 43210"
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      fontSize: "14px",
                      outline: "none",
                    }}
                  />
                </div>

                <div style={{ gridColumn: "1 / -1" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "14px",
                      fontWeight: "600",
                      color: "#374151",
                      marginBottom: "8px",
                    }}
                  >
                    Address *
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="Street address, apartment, suite, etc."
                    rows="3"
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      fontSize: "14px",
                      outline: "none",
                      resize: "vertical",
                    }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "14px",
                      fontWeight: "600",
                      color: "#374151",
                      marginBottom: "8px",
                    }}
                  >
                    City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Mumbai"
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      fontSize: "14px",
                      outline: "none",
                    }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "14px",
                      fontWeight: "600",
                      color: "#374151",
                      marginBottom: "8px",
                    }}
                  >
                    State *
                  </label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    placeholder="Maharashtra"
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      fontSize: "14px",
                      outline: "none",
                    }}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "14px",
                      fontWeight: "600",
                      color: "#374151",
                      marginBottom: "8px",
                    }}
                  >
                    ZIP Code *
                  </label>
                  <input
                    type="text"
                    name="zipCode"
                    value={formData.zipCode}
                    onChange={handleInputChange}
                    placeholder="400001"
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      fontSize: "14px",
                      outline: "none",
                    }}
                  />
                </div>
              </div>
            </div>
          )}

          {step === "PAYMENT" && (
            <div>
              <h3
                style={{
                  fontSize: "24px",
                  fontWeight: "700",
                  color: "#111827",
                  marginBottom: "8px",
                }}
              >
                Payment Method
              </h3>
              <p
                style={{
                  fontSize: "14px",
                  color: "#6b7280",
                  marginBottom: "32px",
                }}
              >
                Choose your preferred payment method
              </p>

              <div
                style={{
                  display: "flex",
                  gap: "16px",
                  marginBottom: "32px",
                }}
              >
                {["card", "upi", "cod"].map((method) => (
                  <div
                    key={method}
                    onClick={() =>
                      setFormData({ ...formData, paymentMethod: method })
                    }
                    style={{
                      flex: 1,
                      padding: "20px",
                      border:
                        formData.paymentMethod === method
                          ? "2px solid #3b82f6"
                          : "2px solid #e5e7eb",
                      borderRadius: "8px",
                      cursor: "pointer",
                      textAlign: "center",
                      transition: "all 0.2s ease",
                      backgroundColor:
                        formData.paymentMethod === method
                          ? "#eff6ff"
                          : "#ffffff",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "14px",
                        fontWeight: "600",
                        color:
                          formData.paymentMethod === method
                            ? "#3b82f6"
                            : "#374151",
                        textTransform: "uppercase",
                      }}
                    >
                      {method === "card"
                        ? "Card"
                        : method === "upi"
                        ? "UPI"
                        : "Cash on Delivery"}
                    </div>
                  </div>
                ))}
              </div>

              {formData.paymentMethod === "card" && (
                <div
                  style={{
                    display: "grid",
                    gap: "20px",
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#374151",
                        marginBottom: "8px",
                      }}
                    >
                      Card Number *
                    </label>
                    <input
                      type="text"
                      name="cardNumber"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      placeholder="1234 5678 9012 3456"
                      maxLength="19"
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "1px solid #d1d5db",
                        borderRadius: "8px",
                        fontSize: "14px",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#374151",
                        marginBottom: "8px",
                      }}
                    >
                      Cardholder Name *
                    </label>
                    <input
                      type="text"
                      name="cardName"
                      value={formData.cardName}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      style={{
                        width: "100%",
                        padding: "12px",
                        border: "1px solid #d1d5db",
                        borderRadius: "8px",
                        fontSize: "14px",
                        outline: "none",
                      }}
                    />
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: "20px",
                    }}
                  >
                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: "14px",
                          fontWeight: "600",
                          color: "#374151",
                          marginBottom: "8px",
                        }}
                      >
                        Expiry Date *
                      </label>
                      <input
                        type="text"
                        name="expiryDate"
                        value={formData.expiryDate}
                        onChange={handleInputChange}
                        placeholder="MM/YY"
                        maxLength="5"
                        style={{
                          width: "100%",
                          padding: "12px",
                          border: "1px solid #d1d5db",
                          borderRadius: "8px",
                          fontSize: "14px",
                          outline: "none",
                        }}
                      />
                    </div>

                    <div>
                      <label
                        style={{
                          display: "block",
                          fontSize: "14px",
                          fontWeight: "600",
                          color: "#374151",
                          marginBottom: "8px",
                        }}
                      >
                        CVV *
                      </label>
                      <input
                        type="text"
                        name="cvv"
                        value={formData.cvv}
                        onChange={handleInputChange}
                        placeholder="123"
                        maxLength="3"
                        style={{
                          width: "100%",
                          padding: "12px",
                          border: "1px solid #d1d5db",
                          borderRadius: "8px",
                          fontSize: "14px",
                          outline: "none",
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {formData.paymentMethod === "upi" && (
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "14px",
                      fontWeight: "600",
                      color: "#374151",
                      marginBottom: "8px",
                    }}
                  >
                    UPI ID *
                  </label>
                  <input
                    type="text"
                    placeholder="yourname@upi"
                    style={{
                      width: "100%",
                      padding: "12px",
                      border: "1px solid #d1d5db",
                      borderRadius: "8px",
                      fontSize: "14px",
                      outline: "none",
                    }}
                  />
                </div>
              )}

              {formData.paymentMethod === "cod" && (
                <div
                  style={{
                    padding: "20px",
                    backgroundColor: "#fef3c7",
                    border: "1px solid #fbbf24",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                  }}
                >
                  <Truck size={24} color="#f59e0b" />
                  <p
                    style={{
                      margin: 0,
                      fontSize: "14px",
                      color: "#92400e",
                    }}
                  >
                    Pay with cash when your order is delivered
                  </p>
                </div>
              )}
            </div>
          )}

          {step === "REVIEW" && (
            <div>
              <h3
                style={{
                  fontSize: "24px",
                  fontWeight: "700",
                  color: "#111827",
                  marginBottom: "24px",
                }}
              >
                Review Your Order
              </h3>

              <div
                style={{
                  display: "grid",
                  gap: "24px",
                }}
              >
                <div
                  style={{
                    padding: "20px",
                    backgroundColor: "#f9fafb",
                    borderRadius: "8px",
                  }}
                >
                  <h4
                    style={{
                      fontSize: "16px",
                      fontWeight: "600",
                      color: "#111827",
                      marginBottom: "12px",
                    }}
                  >
                    Delivery Address
                  </h4>
                  <p
                    style={{
                      margin: "4px 0",
                      fontSize: "14px",
                      color: "#6b7280",
                    }}
                  >
                    {formData.fullName || "Name not provided"}
                  </p>
                  <p
                    style={{
                      margin: "4px 0",
                      fontSize: "14px",
                      color: "#6b7280",
                    }}
                  >
                    {formData.address || "Address not provided"}
                  </p>
                  <p
                    style={{
                      margin: "4px 0",
                      fontSize: "14px",
                      color: "#6b7280",
                    }}
                  >
                    {formData.city}, {formData.state} - {formData.zipCode}
                  </p>
                  <p
                    style={{
                      margin: "4px 0",
                      fontSize: "14px",
                      color: "#6b7280",
                    }}
                  >
                    {formData.phone}
                  </p>
                </div>

                <div
                  style={{
                    padding: "20px",
                    backgroundColor: "#f9fafb",
                    borderRadius: "8px",
                  }}
                >
                  <h4
                    style={{
                      fontSize: "16px",
                      fontWeight: "600",
                      color: "#111827",
                      marginBottom: "12px",
                    }}
                  >
                    Payment Method
                  </h4>
                  <p
                    style={{
                      margin: 0,
                      fontSize: "14px",
                      color: "#6b7280",
                      textTransform: "uppercase",
                    }}
                  >
                    {formData.paymentMethod === "card"
                      ? "Credit/Debit Card"
                      : formData.paymentMethod === "upi"
                      ? "UPI"
                      : "Cash on Delivery"}
                  </p>
                </div>

                <div
                  style={{
                    padding: "20px",
                    backgroundColor: "#f9fafb",
                    borderRadius: "8px",
                  }}
                >
                  <h4
                    style={{
                      fontSize: "16px",
                      fontWeight: "600",
                      color: "#111827",
                      marginBottom: "12px",
                    }}
                  >
                    Order Summary
                  </h4>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "8px",
                    }}
                  >
                    <span style={{ fontSize: "14px", color: "#6b7280" }}>
                      Subtotal
                    </span>
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: "600",
                        color: "#111827",
                      }}
                    >
                      ₹{totalPrice.toFixed(2)}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        marginBottom: "8px",
                      }}
                    >
                      <span style={{ fontSize: "14px", color: "#10b981" }}>
                        Discount
                      </span>
                      <span
                        style={{
                          fontSize: "14px",
                          fontWeight: "600",
                          color: "#10b981",
                        }}
                      >
                        -₹{discount.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      paddingTop: "12px",
                      borderTop: "1px solid #e5e7eb",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "16px",
                        fontWeight: "700",
                        color: "#111827",
                      }}
                    >
                      Total
                    </span>
                    <span
                      style={{
                        fontSize: "16px",
                        fontWeight: "700",
                        color: "#111827",
                      }}
                    >
                      ₹{(totalPrice - (discount || 0)).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === "SUCCESS" && (
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                padding: "40px 20px",
              }}
            >
              <div
                style={{
                  width: "100px",
                  height: "100px",
                  backgroundColor: "#d1fae5",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "24px",
                }}
              >
                <CheckCircle size={60} color="#10b981" />
              </div>

              <h3
                style={{
                  fontSize: "28px",
                  fontWeight: "700",
                  color: "#111827",
                  marginBottom: "12px",
                }}
              >
                Order Placed Successfully!
              </h3>

              <p
                style={{
                  fontSize: "16px",
                  color: "#6b7280",
                  marginBottom: "32px",
                  maxWidth: "500px",
                }}
              >
                Thank you for your purchase! We've sent a confirmation email to{" "}
                {formData.email}. Your order will be delivered within 5-7
                business days.
              </p>

              <div
                style={{
                  backgroundColor: "#f9fafb",
                  padding: "20px",
                  borderRadius: "8px",
                  marginBottom: "24px",
                  width: "100%",
                  maxWidth: "400px",
                }}
              >
                <p
                  style={{
                    fontSize: "14px",
                    color: "#6b7280",
                    margin: "0 0 8px 0",
                  }}
                >
                  Order Number
                </p>
                <p
                  style={{
                    fontSize: "20px",
                    fontWeight: "700",
                    color: "#111827",
                    margin: 0,
                  }}
                >
                  #ORD{Math.floor(100000 + Math.random() * 900000)}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginTop: "32px",
          }}
        >
          {step !== "CART" && step !== "SUCCESS" && (
            <button
              onClick={handleBack}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 28px",
                backgroundColor: "transparent",
                border: "2px solid #d1d5db",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "600",
                color: "#374151",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#f9fafb";
                e.currentTarget.style.borderColor = "#9ca3af";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.borderColor = "#d1d5db";
              }}
            >
              <ArrowLeft size={20} />
              Back
            </button>
          )}

          {step !== "SUCCESS" ? (
            <button
              onClick={handleNext}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 28px",
                backgroundColor: "#3b82f6",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "600",
                color: "#ffffff",
                cursor: "pointer",
                marginLeft: "auto",
                transition: "all 0.2s ease",
                boxShadow: "0 4px 12px rgba(59,130,246,0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#2563eb";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 6px 16px rgba(59,130,246,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#3b82f6";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(59,130,246,0.3)";
              }}
            >
              {step === "REVIEW" ? "Place Order" : "Continue"}
              <ArrowRight size={20} />
            </button>
          ) : (
            <button
              onClick={handleGoHome}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "14px 28px",
                backgroundColor: "#3b82f6",
                border: "none",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "600",
                color: "#ffffff",
                cursor: "pointer",
                margin: "0 auto",
                transition: "all 0.2s ease",
                boxShadow: "0 4px 12px rgba(59,130,246,0.3)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "#2563eb";
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 6px 16px rgba(59,130,246,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "#3b82f6";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(59,130,246,0.3)";
              }}
            >
              <Home size={20} />
              Go to Home
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CheckOut;
