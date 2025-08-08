import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
  Animated,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { BlurView } from "expo-blur";
import { StatusBar } from "expo-status-bar";

const BACKEND_URL = "http://localhost:3001"; // Change to your machine IP when testing on a physical device

function AnimatedGradientButton({
  label,
  colors,
  onPress,
  containerStyle,
  gradientStyle,
  textStyle,
  disabled,
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const pressIn = () => {
    Animated.spring(scale, {
      toValue: 0.96,
      useNativeDriver: true,
      speed: 20,
      bounciness: 6,
    }).start();
  };
  const pressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      useNativeDriver: true,
      speed: 18,
      bounciness: 10,
    }).start();
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={disabled ? undefined : onPress}
      onPressIn={disabled ? undefined : pressIn}
      onPressOut={disabled ? undefined : pressOut}
      style={containerStyle}
      disabled={disabled}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        <LinearGradient
          colors={colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={gradientStyle}
        >
          <Text style={textStyle}>{label}</Text>
        </LinearGradient>
      </Animated.View>
    </TouchableOpacity>
  );
}

function WelcomeScreen({ onVeg, onBeverage }) {
  const handleSelect = (choice) => {
    if (choice === "Veg") return onVeg?.();
    return onBeverage?.();
  };

  return (
    <ImageBackground
      source={require("./images/food.jpg")}
      resizeMode="cover"
      style={styles.container}
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.35)", "rgba(0,0,0,0.35)"]}
        style={styles.overlay}
      />
      <StatusBar style="light" />
      <View style={styles.center}>
        <BlurView intensity={60} tint="light" style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>Welcome to Daily fuel!</Text>
          <Text style={styles.welcomeSubtitle}>Enjoy your meal journey 🚀</Text>

          <View style={styles.welcomeActionsRow}>
            <AnimatedGradientButton
              label="🥦  Veg"
              colors={["#ffd89b", "#c1f09b"]}
              onPress={() => handleSelect("Veg")}
              containerStyle={styles.actionButtonWrap}
              gradientStyle={styles.actionButton}
              textStyle={styles.actionText}
            />
            <AnimatedGradientButton
              label="🥤  Beverage"
              colors={["#ffb3c2", "#b0f1a3"]}
              onPress={() => handleSelect("Beverage")}
              containerStyle={styles.actionButtonWrap}
              gradientStyle={styles.actionButton}
              textStyle={styles.actionText}
            />
          </View>
        </BlurView>
      </View>
    </ImageBackground>
  );
}

const THALI_DATA = [
  {
    key: "punjabi",
    name: "Punjabi Thali",
    price: 70,
    speciality:
      "1 Rich use of dairy: Heavy use of butter, cream, paneer, and ghee in almost every dish.\n2.Tandoori cooking: Naan, roti, and kebabs are often tandoor-cooked, giving them a smoky flavor.",
  },
  {
    key: "rajasthani",
    name: "Rajasthani Thali",
    price: 65,
    speciality:
      "1.Dry & spicy food: Due to water scarcity, dishes are often dry (e.g., Ker Sangri) and very spicy.\n2.Unique grains: Uses coarse grains like bajra and jowar instead of wheat or rice.",
  },
  {
    key: "awadhi",
    name: "Awadhi Thali",
    price: 90,
    speciality:
      "1 Royal Nawabi influence: rich gravies (veg) come from Awadhi cuisine.\n2.Balanced spices: The food is subtly spiced, focusing more on aroma than heat.",
  },
  {
    key: "himachali",
    name: "Himanchali Thali",
    price: 80,
    speciality:
      "1.Yogurt-based gravies: Dishes like madra are cooked in thick curd, giving them a tangy richness.\n2.Local grains & pulses: Includes foods like sepu vadi made from ground pulses, unique to the hills.",
  },
];

const BEVERAGE_DATA = [
  { key: "coke", name: "Coca Cola", price: 20 },
  { key: "tropicana", name: "Tropicana", price: 20 },
  { key: "redbull", name: "Red Bull", price: 120 },
  { key: "lipton", name: "Lipton", price: 50 },
  { key: "minutemaid", name: "Minute Maid", price: 25 },
];

function VegScreen({ onBack, onNext }) {
  const [selectedKey, setSelectedKey] = useState(THALI_DATA[0].key);
  const selected =
    THALI_DATA.find((t) => t.key === selectedKey) || THALI_DATA[0];

  return (
    <ImageBackground
      source={require("./images/veg.jpg")}
      resizeMode="cover"
      style={styles.container}
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.35)", "rgba(0,0,0,0.35)"]}
        style={styles.overlay}
      />
      <StatusBar style="light" />
      <View style={styles.center}>
        <BlurView intensity={65} tint="light" style={styles.vegCard}>
          <Text style={styles.chooseTitle}>CHOOSE YOUR FOOD TYPE</Text>

          <View style={styles.vegBodyRow}>
            <View style={styles.listCol}>
              {THALI_DATA.map((item) => {
                const isActive = item.key === selectedKey;
                return (
                  <TouchableOpacity
                    key={item.key}
                    activeOpacity={0.9}
                    onPress={() => setSelectedKey(item.key)}
                  >
                    {isActive ? (
                      <LinearGradient
                        colors={["#4ade80", "#fcd34d"]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={styles.thaliGradientBorder}
                      >
                        <View style={styles.thaliItemActive}>
                          <Text style={styles.thaliTextActive}>
                            {item.name}
                          </Text>
                        </View>
                      </LinearGradient>
                    ) : (
                      <View style={styles.thaliItem}>
                        <Text style={styles.thaliText}>{item.name}</Text>
                      </View>
                    )}
                  </TouchableOpacity>
                );
              })}

              {/* Next button directly below the list */}
              <AnimatedGradientButton
                label="Next"
                colors={["#34d399", "#fcd34d"]}
                onPress={() => onNext?.(selected)}
                containerStyle={styles.nextUnderWrap}
                gradientStyle={styles.nextBtn}
                textStyle={styles.nextText}
              />
            </View>

            <View style={styles.detailCol}>
              <View style={styles.specialityBox}>
                <Text style={styles.specialityText}>{selected.speciality}</Text>
              </View>

              {/* Price box directly under the speciality text box */}
              <View style={styles.priceUnder}>
                <View style={styles.priceBox}>
                  <Text style={styles.priceText}>₹{selected.price}</Text>
                </View>
                <Text style={styles.priceLabel}>PRICE IN RUPEE</Text>
              </View>
            </View>
          </View>
        </BlurView>
      </View>
    </ImageBackground>
  );
}

function BeverageScreen({ onBack, onPay }) {
  const [selectedKey, setSelectedKey] = useState(BEVERAGE_DATA[0].key);
  const [qty, setQty] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const selected =
    BEVERAGE_DATA.find((b) => b.key === selectedKey) || BEVERAGE_DATA[0];
  const total = selected.price * qty;

  const adjustQty = (delta) => {
    setQty((q) => Math.max(1, q + delta));
  };

  return (
    <ImageBackground
      source={require("./images/beverage.webp")}
      resizeMode="cover"
      style={styles.container}
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.35)", "rgba(0,0,0,0.35)"]}
        style={styles.overlay}
      />
      <StatusBar style="light" />
      <View style={styles.center}>
        <BlurView intensity={65} tint="light" style={styles.beverageCard}>
          <Text style={styles.chooseTitle}>CHOOSE YOUR BEVERAGE</Text>

          {/* Dropdown selector */}
          <TouchableOpacity
            activeOpacity={0.9}
            onPress={() => setIsOpen((v) => !v)}
            style={styles.selectBox}
          >
            <Text style={styles.selectText}>{selected.name}</Text>
          </TouchableOpacity>
          {isOpen && (
            <View style={styles.dropdown}>
              {BEVERAGE_DATA.map((item) => {
                const active = item.key === selectedKey;
                return (
                  <TouchableOpacity
                    key={item.key}
                    onPress={() => {
                      setSelectedKey(item.key);
                      setIsOpen(false);
                    }}
                    style={[
                      styles.dropdownItem,
                      active && styles.dropdownItemActive,
                    ]}
                  >
                    <Text
                      style={[
                        styles.dropdownItemText,
                        active && styles.dropdownItemTextActive,
                      ]}
                    >
                      {item.name} • ₹{item.price}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}

          {/* Controls row: pay + qty + total */}
          <View style={styles.bevControlsRow}>
            <AnimatedGradientButton
              label={`pay`}
              colors={["#fb7185", "#f59e0b"]}
              onPress={() => onPay?.({ item: selected, qty, total })}
              containerStyle={styles.payBtnWrap}
              gradientStyle={styles.payBtn}
              textStyle={styles.payText}
            />

            <View style={styles.qtyRow}>
              <TouchableOpacity
                style={styles.qtyBox}
                onPress={() => adjustQty(-1)}
              >
                <Text style={styles.qtyText}>-</Text>
              </TouchableOpacity>
              <View style={[styles.qtyBox, styles.qtyValue]}>
                <Text style={styles.qtyText}>{qty}</Text>
              </View>
              <TouchableOpacity
                style={styles.qtyBox}
                onPress={() => adjustQty(1)}
              >
                <Text style={styles.qtyText}>+</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.priceColumn}>
              <View style={styles.priceBox}>
                <Text style={styles.priceText}>₹{total}</Text>
              </View>
              <Text style={styles.priceLabel}>PRICE IN RUPEE</Text>
            </View>
          </View>
        </BlurView>
      </View>
    </ImageBackground>
  );
}

function DetailsScreen({ selection, onBook }) {
  const [name, setName] = useState("");
  const [regNo, setRegNo] = useState("");

  const book = () => {
    if (!name || !regNo) {
      Alert.alert("Missing info", "Please enter Name and RegNo");
      return;
    }
    onBook?.({ name, regNo });
  };

  return (
    <ImageBackground
      source={require("./images/beverage.webp")}
      resizeMode="cover"
      style={styles.container}
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.35)", "rgba(0,0,0,0.35)"]}
        style={styles.overlay}
      />
      <StatusBar style="light" />
      <View style={styles.center}>
        <BlurView intensity={65} tint="light" style={styles.detailsCard}>
          <Text style={styles.detailsTitle}>Enter Details</Text>

          <View style={styles.fieldRow}>
            <Text style={styles.fieldLabel}>Name</Text>
            <TextInput
              style={styles.fieldInput}
              placeholder="Enter your name"
              placeholderTextColor="#9CA3AF"
              value={name}
              onChangeText={setName}
            />
          </View>

          <View style={styles.fieldRow}>
            <Text style={styles.fieldLabel}>RegNo</Text>
            <TextInput
              style={styles.fieldInput}
              placeholder="Registration number"
              placeholderTextColor="#9CA3AF"
              value={regNo}
              onChangeText={setRegNo}
            />
          </View>

          <AnimatedGradientButton
            label="Book"
            colors={["#60a5fa", "#f0abfc"]}
            onPress={book}
            gradientStyle={styles.bookBtn}
            textStyle={styles.bookText}
          />
        </BlurView>
      </View>
    </ImageBackground>
  );
}

function BankScreen({ onBack, onChoose }) {
  return (
    <ImageBackground
      source={require("./images/bank.jpg")}
      resizeMode="cover"
      style={styles.container}
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.4)", "rgba(0,0,0,0.4)"]}
        style={styles.overlay}
      />
      <StatusBar style="light" />
      <View style={styles.center}>
        <BlurView intensity={60} tint="light" style={styles.bankCard}>
          <Text style={styles.bankTitle}>CHOOSE YOUR BANK</Text>

          <View style={styles.bankButtons}>
            <AnimatedGradientButton
              label="HDFC"
              colors={["#f59e0b", "#34d399"]}
              onPress={() => onChoose?.("HDFC")}
              containerStyle={styles.bankBtnWrap}
              gradientStyle={styles.bankBtn}
              textStyle={styles.bankText}
            />
            <AnimatedGradientButton
              label="AXIS"
              colors={["#fbbf24", "#22c55e"]}
              onPress={() => onChoose?.("AXIS")}
              containerStyle={styles.bankBtnWrap}
              gradientStyle={styles.bankBtn}
              textStyle={styles.bankText}
            />
            <AnimatedGradientButton
              label="SBI"
              colors={["#a78bfa", "#f0abfc"]}
              onPress={() => onChoose?.("SBI")}
              containerStyle={styles.bankBtnWrap}
              gradientStyle={styles.bankBtn}
              textStyle={styles.bankText}
            />
          </View>
        </BlurView>
      </View>
    </ImageBackground>
  );
}

function PaymentModeScreen({ onBack, onSelect }) {
  return (
    <ImageBackground
      source={require("./images/cards.jpg")}
      resizeMode="cover"
      style={styles.container}
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.35)", "rgba(0,0,0,0.35)"]}
        style={styles.overlay}
      />
      <StatusBar style="light" />
      <View style={styles.center}>
        <BlurView intensity={60} tint="light" style={styles.paymentCard}>
          <Text style={styles.paymentTitle}>CHOOSE YOUR PAYMENT MODE</Text>

          <View style={styles.bankButtons}>
            <AnimatedGradientButton
              label="DEBIT"
              colors={["#60a5fa", "#c1f09b"]}
              onPress={() => onSelect?.("DEBIT")}
              containerStyle={styles.bankBtnWrap}
              gradientStyle={styles.bankBtn}
              textStyle={styles.bankText}
            />
            <AnimatedGradientButton
              label="CREDIT"
              colors={["#93c5fd", "#f0abfc"]}
              onPress={() => onSelect?.("CREDIT")}
              containerStyle={styles.bankBtnWrap}
              gradientStyle={styles.bankBtn}
              textStyle={styles.bankText}
            />
            <AnimatedGradientButton
              label="NETBANKING"
              colors={["#86efac", "#f0abfc"]}
              onPress={() => onSelect?.("NETBANKING")}
              containerStyle={styles.bankBtnWrap}
              gradientStyle={styles.bankBtn}
              textStyle={styles.bankText}
            />
          </View>
        </BlurView>
      </View>
    </ImageBackground>
  );
}

function CardPaymentScreen({ onBack, onPay }) {
  const [card, setCard] = useState("");
  const [mm, setMm] = useState("");
  const [yy, setYy] = useState("");
  const [cvv, setCvv] = useState("");

  const submit = () => {
    onPay?.();
  };

  return (
    <ImageBackground
      source={require("./images/payment.avif")}
      resizeMode="cover"
      style={styles.container}
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.45)", "rgba(0,0,0,0.45)"]}
        style={styles.overlay}
      />
      <StatusBar style="light" />
      <View style={styles.center}>
        <View style={styles.cardPayCard}>
          <Text style={styles.payTitle}>SECURITY:128 BIT SSL ENCRYPTION</Text>

          <View style={styles.payRow}>
            <Text style={styles.payLabel}>Card Number</Text>
            <TextInput
              style={styles.payInput}
              placeholder="0000 0000 0000 0000"
              placeholderTextColor="#9CA3AF"
              keyboardType="number-pad"
              value={card}
              onChangeText={setCard}
            />
          </View>

          <View style={styles.paySmallRow}>
            <View style={styles.smallGroup}>
              <Text style={styles.payLabel}>MM</Text>
              <TextInput
                style={styles.smallInput}
                placeholder="MM"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                value={mm}
                onChangeText={setMm}
                maxLength={2}
              />
            </View>
            <View style={styles.smallGroup}>
              <Text style={styles.payLabel}>YY</Text>
              <TextInput
                style={styles.smallInput}
                placeholder="YY"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                value={yy}
                onChangeText={setYy}
                maxLength={2}
              />
            </View>
            <View style={styles.smallGroup}>
              <Text style={styles.payLabel}>CVV</Text>
              <TextInput
                style={styles.smallInput}
                placeholder="CVV"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                secureTextEntry
                value={cvv}
                onChangeText={setCvv}
                maxLength={4}
              />
            </View>
          </View>

          <View style={styles.actionsRow}>
            <AnimatedGradientButton
              label="SECURELY PAY"
              colors={["#60a5fa", "#f0abfc"]}
              onPress={submit}
              gradientStyle={styles.actionBtn}
              textStyle={styles.actionText}
            />
            <AnimatedGradientButton
              label="BACK"
              colors={["#93c5fd", "#f0abfc"]}
              onPress={onBack}
              gradientStyle={styles.actionBtn}
              textStyle={styles.actionText}
            />
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

function NetBankingScreen({ onBack, onPay }) {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");

  const submit = () => {
    onPay?.();
  };

  return (
    <ImageBackground
      source={require("./images/payment.avif")}
      resizeMode="cover"
      style={styles.container}
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.45)", "rgba(0,0,0,0.45)"]}
        style={styles.overlay}
      />
      <StatusBar style="light" />
      <View style={styles.center}>
        <Text style={styles.netCare}>
          CARE: USERNAME AND PASSWORD ARE CASE SENSITIVE
        </Text>
        <View style={styles.netCard}>
          <View style={styles.netRow}>
            <Text style={styles.netLabel}>USER ID</Text>
            <TextInput
              style={styles.netInput}
              placeholder="Enter user id"
              placeholderTextColor="#9CA3AF"
              value={userId}
              onChangeText={setUserId}
              autoCapitalize="none"
            />
          </View>

          <View style={styles.netRow}>
            <Text style={styles.netLabel}>PASSWORD</Text>
            <TextInput
              style={styles.netInput}
              placeholder="Enter password"
              placeholderTextColor="#9CA3AF"
              value={password}
              onChangeText={setPassword}
              autoCapitalize="none"
              secureTextEntry
            />
          </View>

          <View style={styles.netActions}>
            <AnimatedGradientButton
              label="PAY"
              colors={["#f59e0b", "#22c55e"]}
              onPress={submit}
              gradientStyle={styles.netBtn}
              textStyle={styles.actionText}
            />
            <AnimatedGradientButton
              label="BACK"
              colors={["#93c5fd", "#f0abfc"]}
              onPress={onBack}
              gradientStyle={styles.netBtn}
              textStyle={styles.actionText}
            />
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

function RecordPromptScreen({ onYes, onNo }) {
  return (
    <ImageBackground
      source={require("./images/reservation.avif")}
      resizeMode="cover"
      style={styles.container}
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.25)", "rgba(0,0,0,0.25)"]}
        style={styles.overlay}
      />
      <StatusBar style="light" />
      <View style={styles.center}>
        <BlurView intensity={70} tint="light" style={styles.promptCard}>
          <Text style={styles.promptTitle}>
            Do you want to see your record?
          </Text>
          <View style={styles.promptActions}>
            <AnimatedGradientButton
              label="Yes"
              colors={["#93c5fd", "#86efac"]}
              onPress={onYes}
              gradientStyle={styles.promptBtn}
              textStyle={styles.promptBtnText}
            />
            <AnimatedGradientButton
              label="No"
              colors={["#93c5fd", "#6ee7b7"]}
              onPress={onNo}
              gradientStyle={styles.promptBtn}
              textStyle={styles.promptBtnText}
            />
          </View>
        </BlurView>
      </View>
    </ImageBackground>
  );
}

function SuccessScreen({ seatNumber, onDone }) {
  return (
    <View style={[styles.container, { backgroundColor: "#fff" }]}>
      <StatusBar style="dark" />
      <View style={[styles.center, { paddingHorizontal: 32 }]}>
        <Text style={styles.successCheck}>✓</Text>
        <Text style={styles.successTitle}>Your payment was successful</Text>
        <Text style={styles.successSub}>
          Thank you for your payment. We will be in contact with more details
          shortly
        </Text>
        <View style={styles.seatPill}>
          <Text style={styles.seatPillText}>
            Your reserve seat number is {seatNumber}
          </Text>
        </View>
      </View>
    </View>
  );
}

function ReservationDetailsScreen({ record, onBack }) {
  return (
    <ImageBackground
      source={require("./images/food.jpg")}
      resizeMode="cover"
      style={styles.container}
    >
      <LinearGradient
        colors={["rgba(255,255,255,0.85)", "rgba(255,255,255,0.85)"]}
        style={styles.overlay}
      />
      <View style={styles.center}>
        <View style={styles.tableCard}>
          <Text style={styles.tableTitle}>RESERVATION DETAILS</Text>
          <View style={styles.tableHeader}>
            <Text style={[styles.th, { flex: 1 }]}>Name</Text>
            <Text style={[styles.th, { flex: 1 }]}>RegNo</Text>
            <Text style={[styles.th, { width: 80, textAlign: "right" }]}>
              SeatNo
            </Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={[styles.td, { flex: 1 }]}>{record?.name}</Text>
            <Text style={[styles.td, { flex: 1 }]}>{record?.regNo}</Text>
            <Text style={[styles.td, { width: 80, textAlign: "right" }]}>
              {record?.seatNo}
            </Text>
          </View>
        </View>
      </View>
    </ImageBackground>
  );
}

export default function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [screen, setScreen] = useState("login"); // login | welcome | veg | beverage | details | bank | payment | cardpay | netbanking | record | success
  const [selection, setSelection] = useState(null);
  const [seatNumber, setSeatNumber] = useState(null);
  const [reservation, setReservation] = useState(null);
  // NEW: lift details from Details screen so we persist the exact values the user typed
  const [detailsName, setDetailsName] = useState("");
  const [detailsRegNo, setDetailsRegNo] = useState("");

  const BACKEND_URL = "http://localhost:3002";

  const handleLogin = async () => {
    if (!username || !password) {
      Alert.alert("Missing info", "Please enter username and password");
      return;
    }

    try {
      setIsSubmitting(true);
      const res = await fetch(`${BACKEND_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (!res.ok || !data?.ok) {
        throw new Error(data?.error || "Login failed");
      }
      setScreen("welcome");
    } catch (err) {
      Alert.alert("Login error", err.message || "Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (screen === "veg") {
    return (
      <VegScreen
        onBack={() => setScreen("welcome")}
        onNext={(sel) => {
          setSelection(sel);
          setScreen("details");
        }}
      />
    );
  }
  if (screen === "beverage") {
    return (
      <BeverageScreen
        onBack={() => setScreen("welcome")}
        onPay={() => setScreen("bank")}
      />
    );
  }
  if (screen === "details") {
    return (
      <DetailsScreen
        selection={selection}
        onBook={({ name, regNo }) => {
          setDetailsName(name);
          setDetailsRegNo(regNo);
          setScreen("bank");
        }}
      />
    );
  }
  if (screen === "bank") {
    return (
      <BankScreen
        onBack={() => setScreen("details")}
        onChoose={() => setScreen("payment")}
      />
    );
  }
  if (screen === "payment") {
    return (
      <PaymentModeScreen
        onBack={() => setScreen("bank")}
        onSelect={(m) =>
          setScreen(m === "NETBANKING" ? "netbanking" : "cardpay")
        }
      />
    );
  }
  if (screen === "cardpay") {
    return (
      <CardPaymentScreen
        onBack={() => setScreen("payment")}
        onPay={() => setScreen("record")}
      />
    );
  }
  if (screen === "netbanking") {
    return (
      <NetBankingScreen
        onBack={() => setScreen("payment")}
        onPay={() => setScreen("record")}
      />
    );
  }
  if (screen === "record") {
    return (
      <RecordPromptScreen
        onYes={async () => {
          try {
            // Always use the values from the Details screen
            const name = detailsName || username || "Guest";
            const regNo = detailsRegNo || password || "NA";
            const seat = seatNumber ?? Math.floor(Math.random() * 99) + 1;
            setSeatNumber(seat);

            const res = await fetch(`${BACKEND_URL}/api/reservations`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ name, regNo, seatNo: seat }),
            });
            const data = await res.json();
            if (!res.ok || !data?.ok)
              throw new Error(data?.error || "Save failed");
            setReservation(data.reservation);
            setScreen("reservation");
          } catch (e) {
            Alert.alert("Error", e.message || "Could not save reservation");
          }
        }}
        onNo={() => {
          const seat = Math.floor(Math.random() * 99) + 1;
          setSeatNumber(seat);
          setScreen("success");
        }}
      />
    );
  }
  if (screen === "success") {
    return (
      <SuccessScreen
        seatNumber={seatNumber ?? 1}
        onDone={() => setScreen("welcome")}
      />
    );
  }
  if (screen === "reservation") {
    return (
      <ReservationDetailsScreen
        record={reservation}
        onBack={() => setScreen("welcome")}
      />
    );
  }
  if (screen === "welcome") {
    return (
      <WelcomeScreen
        onVeg={() => setScreen("veg")}
        onBeverage={() => setScreen("beverage")}
      />
    );
  }

  return (
    <ImageBackground
      source={require("./images/login.jpg")}
      resizeMode="cover"
      style={styles.container}
    >
      <LinearGradient
        colors={[
          "rgba(207,161,255,0.35)",
          "rgba(249,210,157,0.25)",
          "rgba(176,163,243,0.35)",
        ]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.overlay}
      />
      <StatusBar style="light" />
      <KeyboardAvoidingView
        style={styles.center}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <BlurView intensity={60} tint="light" style={styles.card}>
          <View style={styles.cardInner}>
            <Text style={styles.title}>DAILY FUEL</Text>

            <TextInput
              style={styles.input}
              placeholder="Username"
              placeholderTextColor="#999"
              autoCapitalize="none"
              value={username}
              onChangeText={setUsername}
            />

            <TextInput
              style={styles.input}
              placeholder="Password"
              placeholderTextColor="#999"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            <AnimatedGradientButton
              label={isSubmitting ? "Please wait" : "Login"}
              colors={["#ffd28f", "#ffb36b"]}
              onPress={handleLogin}
              disabled={isSubmitting}
              containerStyle={styles.buttonWrapper}
              gradientStyle={styles.button}
              textStyle={styles.buttonText}
            />
          </View>
        </BlurView>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  // Login card
  card: {
    width: "100%",
    maxWidth: 520,
    borderRadius: 24,
    overflow: "hidden",
    borderWidth: 1.2,
    borderColor: "rgba(255,255,255,0.6)",
    backgroundColor: "rgba(255,255,255,0.15)",
  },
  cardInner: {
    paddingHorizontal: 24,
    paddingVertical: 28,
  },
  title: {
    fontSize: 34,
    fontWeight: "900",
    color: "#1b1b1b",
    textAlign: "center",
    letterSpacing: 2,
    marginBottom: 22,
    textShadowColor: "rgba(255,255,255,0.7)",
    textShadowRadius: 8,
  },
  input: {
    height: 48,
    borderRadius: 24,
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  buttonWrapper: {
    marginTop: 8,
    marginBottom: 16,
  },
  button: {
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  buttonText: {
    color: "#1b1b1b",
    fontWeight: "700",
    fontSize: 16,
  },
  // Welcome screen styles
  welcomeCard: {
    width: "88%",
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.7)",
    backgroundColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    gap: 10,
  },
  welcomeTitle: {
    fontSize: 28,
    fontWeight: "900",
    color: "#d04f00",
    textAlign: "center",
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: "#333",
    marginBottom: 4,
    textAlign: "center",
  },
  welcomeActionsRow: {
    width: "100%",
    flexDirection: "row",
    gap: 14,
  },
  actionButtonWrap: {
    flex: 1,
  },
  actionButton: {
    height: 44,
    width: "100%",
    paddingHorizontal: 16,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  actionText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
  },
  // Veg screen styles
  vegCard: {
    width: "92%",
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.7)",
    backgroundColor: "rgba(255,255,255,0.25)",
    gap: 14,
  },
  chooseTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#1f2937",
    textAlign: "center",
    letterSpacing: 1.2,
    marginBottom: 6,
  },
  vegBodyRow: {
    flexDirection: "row",
    gap: 16,
  },
  controlsRow: {
    marginTop: 10,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  listCol: {
    flex: 1,
    gap: 10,
  },
  detailCol: {
    flex: 1.3,
    gap: 12,
  },
  thaliGradientBorder: {
    padding: 2,
    borderRadius: 10,
    marginBottom: 8,
    alignSelf: "stretch",
    width: "100%",
  },
  thaliItemActive: {
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    alignSelf: "stretch",
    width: "100%",
  },
  thaliTextActive: {
    fontWeight: "900",
    color: "#166534",
    fontSize: 16,
  },
  thaliItem: {
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    alignSelf: "stretch",
    width: "100%",
  },
  thaliText: {
    fontSize: 16,
    color: "#111827",
  },
  specialityBox: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    minHeight: 120,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },
  specialityText: {
    color: "#374151",
    lineHeight: 20,
  },
  nextRowButton: {
    width: 140,
    flexShrink: 0,
  },
  nextBtn: {
    height: 44,
    width: "100%",
    paddingHorizontal: 24,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  nextText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#fff",
  },
  /* New placements */
  nextUnderWrap: {
    width: "80%",
    alignSelf: "flex-start",
    marginTop: 8,
  },
  priceUnder: {
    width: "80%",
    alignSelf: "flex-start",
    marginTop: 8,
    alignItems: "center",
    gap: 6,
  },
  priceBox: {
    height: 44,
    minWidth: 80,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  priceText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111827",
  },
  priceLabel: {
    fontSize: 12,
    color: "#374151",
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  // Beverage screen styles
  beverageCard: {
    width: "88%",
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 22,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.7)",
    backgroundColor: "rgba(255,255,255,0.25)",
    gap: 16,
    alignItems: "center",
  },
  // Dropdown styles
  selectBox: {
    width: "80%",
    height: 44,
    borderRadius: 12,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    alignItems: "center",
    justifyContent: "center",
  },
  selectText: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  dropdown: {
    width: "80%",
    backgroundColor: "#fff",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    overflow: "hidden",
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  dropdownItemActive: {
    backgroundColor: "#eefce8",
  },
  dropdownItemText: {
    color: "#111827",
    fontSize: 15,
  },
  dropdownItemTextActive: {
    fontWeight: "800",
    color: "#166534",
  },
  bevControlsRow: {
    width: "80%",
    alignSelf: "center",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  payBtnWrap: {
    width: "100%",
  },
  payBtn: {
    height: 44,
    width: "100%",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  payText: {
    color: "#fff",
    fontWeight: "800",
  },
  qtyRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
  },
  qtyBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    alignItems: "center",
    justifyContent: "center",
  },
  qtyValue: {
    width: 44,
  },
  qtyText: {
    fontSize: 16,
    fontWeight: "800",
    color: "#111827",
  },
  priceColumn: {
    width: "100%",
    alignItems: "center",
    gap: 6,
  },
  // Details screen styles
  detailsCard: {
    width: "88%",
    borderRadius: 24,
    paddingHorizontal: 22,
    paddingVertical: 26,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.7)",
    backgroundColor: "rgba(255,255,255,0.25)",
  },
  detailsTitle: {
    textAlign: "center",
    fontSize: 28,
    fontWeight: "900",
    color: "#111827",
    marginBottom: 16,
  },
  fieldRow: {
    width: "100%",
    marginBottom: 12,
  },
  fieldLabel: {
    color: "#111827",
    fontWeight: "800",
    marginBottom: 6,
  },
  fieldInput: {
    height: 44,
    borderRadius: 12,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingHorizontal: 12,
  },
  bookBtn: {
    marginTop: 8,
    height: 46,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  bookText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
  },
  // Bank screen styles
  bankCard: {
    width: "88%",
    borderRadius: 24,
    paddingHorizontal: 22,
    paddingVertical: 26,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.7)",
    backgroundColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    gap: 16,
  },
  bankTitle: {
    fontSize: 24,
    fontWeight: "900",
    color: "#1e3a8a",
    letterSpacing: 1.2,
  },
  bankButtons: {
    width: "70%",
    gap: 12,
  },
  bankBtnWrap: {
    width: "100%",
  },
  bankBtn: {
    height: 44,
    width: "100%",
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  bankText: {
    color: "#fff",
    fontWeight: "900",
    letterSpacing: 1,
  },
  // Payment screen styles
  paymentCard: {
    width: "88%",
    borderRadius: 24,
    paddingHorizontal: 22,
    paddingVertical: 26,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.7)",
    backgroundColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    gap: 16,
  },
  paymentTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#ef4444",
    letterSpacing: 1.2,
  },
  // Card payment styles
  cardPayCard: {
    width: "88%",
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 18,
    backgroundColor: "rgba(0,0,0,0.7)",
    gap: 12,
  },
  payTitle: {
    color: "#e5e7eb",
    fontSize: 16,
    fontWeight: "900",
    letterSpacing: 2,
    textAlign: "center",
    marginBottom: 6,
  },
  payRow: {
    width: "100%",
  },
  payLabel: {
    color: "#e5e7eb",
    marginBottom: 6,
    fontWeight: "700",
  },
  payInput: {
    height: 42,
    backgroundColor: "#3f3f46",
    borderRadius: 8,
    paddingHorizontal: 12,
    color: "#e5e7eb",
  },
  paySmallRow: {
    flexDirection: "row",
    gap: 12,
  },
  smallGroup: { flex: 1 },
  smallInput: {
    height: 42,
    backgroundColor: "#3f3f46",
    borderRadius: 8,
    paddingHorizontal: 12,
    color: "#e5e7eb",
  },
  actionsRow: {
    marginTop: 8,
    flexDirection: "row",
    gap: 12,
  },
  actionBtn: {
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  actionText: {
    color: "#fff",
    fontWeight: "900",
  },
  // Netbanking styles
  netCare: {
    color: "#ef4444",
    fontStyle: "italic",
    fontWeight: "900",
    marginBottom: 10,
  },
  netCard: {
    width: "88%",
    backgroundColor: "rgba(0,0,0,0.7)",
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 18,
    gap: 12,
  },
  netRow: {
    width: "100%",
  },
  netLabel: {
    color: "#e5e7eb",
    marginBottom: 6,
    fontWeight: "700",
  },
  netInput: {
    height: 42,
    backgroundColor: "#3f3f46",
    borderRadius: 8,
    paddingHorizontal: 12,
    color: "#e5e7eb",
  },
  netActions: {
    marginTop: 8,
    flexDirection: "row",
    gap: 12,
  },
  netBtn: {
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  // Prompt styles
  promptCard: {
    width: "84%",
    borderRadius: 20,
    paddingVertical: 22,
    paddingHorizontal: 18,
    backgroundColor: "rgba(255,255,255,0.95)",
    alignItems: "center",
    gap: 14,
  },
  promptTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#1e3a8a",
    textAlign: "center",
  },
  promptActions: {
    flexDirection: "row",
    gap: 14,
  },
  promptBtn: {
    height: 40,
    width: 90,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  promptBtnText: {
    color: "#fff",
    fontWeight: "800",
  },
  // Success screen styles
  successCheck: {
    fontSize: 64,
    color: "#22c55e",
    marginBottom: 8,
  },
  successTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#374151",
    textAlign: "center",
    marginBottom: 8,
  },
  successSub: {
    color: "#6b7280",
    textAlign: "center",
    marginBottom: 16,
  },
  seatPill: {
    backgroundColor: "#fff",
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
    shadowColor: "#22c55e",
    shadowOpacity: 0.5,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 0 },
    borderWidth: 1,
    borderColor: "#a7f3d0",
  },
  seatPillText: {
    color: "#16a34a",
    fontSize: 16,
    fontWeight: "900",
    textAlign: "center",
  },
  // Table styles
  tableCard: {
    width: "90%",
    maxWidth: 700,
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingVertical: 18,
    paddingHorizontal: 14,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  tableTitle: {
    fontSize: 22,
    fontWeight: "900",
    color: "#111827",
    textAlign: "center",
    marginBottom: 12,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#eef2ff",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  th: {
    fontWeight: "800",
    color: "#4f46e5",
  },
  tableRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    backgroundColor: "#fafafa",
  },
  td: {
    color: "#111827",
  },
});
