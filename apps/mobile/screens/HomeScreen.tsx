import { useState } from "react";
import {
  Modal,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { places, categoryLabel } from "@karibu/shared";
import { loadSaved, saveSaved } from "../storage";
import BottomNav from "../components/BottomNav";
import Icon from "../components/Icon";
import { DANGER, GLASS, GLASS_BORDER, INK, INK2, MUTED } from "../theme";

const categories = [
  { label: "Popular", value: "All", icon: "emergency" },
  { label: "Hotels", value: "Hotels", icon: "hotel" },
  { label: "Clinics", value: "Clinics", icon: "clinic" },
  { label: "Hospitals", value: "Hospitals", icon: "hospital" },
  { label: "Emergency", value: "Emergency", icon: "phone" },
] as const;

type CategoryFilter = (typeof categories)[number]["value"];

const placeCategory: Record<Exclude<CategoryFilter, "All" | "Emergency">, string> = {
  Hotels: "hotel",
  Clinics: "clinic",
  Hospitals: "hospital",
};

const shortcuts = [
  { label: "My bookings", route: "bookings", icon: "calendar" },
  { label: "Saved places", route: "saved", icon: "heart" },
  { label: "Profile", route: "profile", icon: "user" },
  { label: "Settings", route: "settings", icon: "settings" },
] as const;

export default function HomeScreen({ navigate }: any) {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [savedIds, setSavedIds] = useState<string[]>(loadSaved);
  const [menuVisible, setMenuVisible] = useState(false);
  const filteredPlaces =
    category === "All" || category === "Emergency"
      ? places
      : places.filter((place) => place.category === placeCategory[category]);

  const toggleSaved = (id: string) => {
    const next = savedIds.includes(id)
      ? savedIds.filter((savedId) => savedId !== id)
      : [...savedIds, id];
    setSavedIds(next);
    saveSaved(next);
  };

  return (
    <View style={styles.root}>
      <View pointerEvents="none" style={styles.backgroundBlob} />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => setMenuVisible(true)}
            accessibilityRole="button"
            accessibilityLabel="Open menu"
          >
            <Icon name="menu" size={21} color={INK2} />
          </TouchableOpacity>
          <View style={styles.brand}>
            <View style={styles.brandMark}>
              <Icon name="plus" size={17} color="#fff" />
            </View>
            <Text style={styles.brandName}>Karibu</Text>
          </View>
          <TouchableOpacity
            style={styles.iconButton}
            onPress={() => navigate("notifications")}
            accessibilityRole="button"
            accessibilityLabel="Notifications"
          >
            <Icon name="bell" size={20} color={INK2} />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.search}
          onPress={() => navigate("search")}
          accessibilityRole="button"
          accessibilityLabel="Search hotels, clinics, and hospitals"
        >
          <Icon name="search" size={19} color={INK2} />
          <Text style={styles.searchHint}>Search hotels, clinics, hospitals</Text>
          <View style={styles.location}>
            <Icon name="location" size={14} color={INK2} />
            <Text style={styles.locationText}>Near you</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.hero}
          onPress={() => navigate("search")}
          accessibilityRole="button"
          accessibilityLabel="Browse care and stays near Kakuma"
        >
          <View style={styles.heroCopy}>
            <Text style={styles.heroEyebrow}>NEARBY · KAKUMA</Text>
            <Text style={styles.heroTitle}>Care & stays</Text>
            <Text style={styles.heroSub}>Find trusted places around you</Text>
          </View>
          <View pointerEvents="none" style={styles.heroArt}>
            <View style={styles.heroRingOuter} />
            <View style={styles.heroRingInner} />
            <View style={styles.heroIcon}>
              <Icon name="hospital" size={34} color="#5be3a8" />
            </View>
            <View style={styles.heroSmallIcon}>
              <Icon name="hotel" size={19} color="#fff" />
            </View>
          </View>
        </TouchableOpacity>

        <View style={styles.categoryRow} accessibilityLabel="Filter by category">
          {categories.map((item) => {
            const selected = category === item.value;
            const emergency = item.value === "Emergency";
            return (
              <TouchableOpacity
                key={item.value}
                style={styles.categoryButton}
                onPress={() =>
                  emergency ? navigate("emergency") : setCategory(item.value)
                }
                accessibilityRole="button"
                accessibilityLabel={item.label}
                accessibilityState={{ selected }}
              >
                <View
                  style={[
                    styles.categoryIcon,
                    selected && styles.categoryIconSelected,
                    emergency && styles.categoryIconEmergency,
                  ]}
                >
                  <Icon
                    name={item.icon}
                    size={23}
                    color={selected ? "#5be3a8" : emergency ? DANGER : INK2}
                  />
                </View>
                <Text
                  numberOfLines={1}
                  style={[
                    styles.categoryLabel,
                    selected && styles.categoryLabelSelected,
                    emergency && styles.emergencyLabel,
                  ]}
                >
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Open near you</Text>
          <TouchableOpacity
            onPress={() => navigate("search")}
            accessibilityRole="button"
            accessibilityLabel="View all places"
          >
            <Text style={styles.link}>View all</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.placeRow}
        >
          {filteredPlaces.map((place) => {
            const isSaved = savedIds.includes(place.id);
            const tileStyle =
              place.category === "hotel"
                ? styles.hotelTile
                : place.category === "clinic"
                  ? styles.clinicTile
                  : styles.hospitalTile;
            const icon =
              place.category === "hotel"
                ? "hotel"
                : place.category === "clinic"
                  ? "clinic"
                  : "hospital";

            return (
              <View key={place.id} style={styles.placeCard}>
                <TouchableOpacity
                  style={[styles.placeTile, tileStyle]}
                  onPress={() => navigate("place", { id: place.id })}
                  accessibilityRole="button"
                  accessibilityLabel={`View ${place.name}`}
                >
                  <Icon
                    name={icon}
                    size={38}
                    color={place.category === "clinic" ? INK2 : "#fff"}
                  />
                  <View
                    style={[
                      styles.placeTag,
                      place.category === "hotel"
                        ? styles.hotelTag
                        : place.category === "clinic"
                          ? styles.clinicTag
                          : styles.hospitalTag,
                    ]}
                  >
                    <Text
                      style={[
                        styles.placeTagText,
                        {
                          color:
                            place.category === "hotel"
                              ? "#8a5200"
                              : place.category === "clinic"
                                ? "#0b5a41"
                                : "#14508c",
                        },
                      ]}
                    >
                      {categoryLabel(place.category)}
                    </Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.saveButton}
                  onPress={() => toggleSaved(place.id)}
                  accessibilityRole="button"
                  accessibilityLabel={`${isSaved ? "Remove" : "Save"} ${place.name}`}
                  accessibilityState={{ selected: isSaved }}
                >
                  <Icon
                    name="heart"
                    size={16}
                    color={isSaved ? DANGER : INK2}
                  />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.placeDetails}
                  onPress={() => navigate("place", { id: place.id })}
                  accessibilityRole="button"
                  accessibilityLabel={`View details for ${place.name}`}
                >
                  <Text numberOfLines={1} style={styles.placeName}>
                    {place.name}
                  </Text>
                  <Text numberOfLines={1} style={styles.placeMeta}>
                    {categoryLabel(place.category)} · {place.distanceKm} km
                  </Text>
                  <View style={styles.placeFooter}>
                    <View style={styles.rating}>
                      <Icon name="star" size={13} color="#f5a524" />
                      <Text style={styles.ratingText}>
                        {place.rating.toFixed(1)} ({place.reviewCount})
                      </Text>
                    </View>
                    <View style={styles.status}>
                      <View
                        style={[
                          styles.statusDot,
                          !place.openNow && styles.statusDotClosed,
                        ]}
                      />
                      <Text
                        style={[
                          styles.statusText,
                          !place.openNow && styles.statusTextClosed,
                        ]}
                      >
                        {place.openNow ? "Open now" : "Closed"}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </View>
            );
          })}
        </ScrollView>

        <View style={styles.trustCard}>
          <View style={styles.trustIcon}>
            <Icon name="verified" size={20} color={INK2} />
          </View>
          <View style={styles.trustCopy}>
            <Text style={styles.trustTitle}>Verified providers only</Text>
            <Text style={styles.trustSub}>
              Clinics and hospitals are checked before listing.
            </Text>
          </View>
        </View>
      </ScrollView>

      <BottomNav navigate={navigate} active="home" />

      <Modal
        visible={menuVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setMenuVisible(false)}
      >
        <View style={styles.modalRoot}>
          <TouchableOpacity
            style={styles.modalBackdrop}
            onPress={() => setMenuVisible(false)}
            accessibilityRole="button"
            accessibilityLabel="Close menu"
          />
          <View style={styles.menuSheet}>
            <View style={styles.sheetHandle} />
            <View style={styles.menuHeader}>
              <View>
                <Text style={styles.menuTitle}>Your Karibu</Text>
                <Text style={styles.menuSubtitle}>Quick links</Text>
              </View>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setMenuVisible(false)}
                accessibilityRole="button"
                accessibilityLabel="Close"
              >
                <Icon name="close" size={18} color={INK2} />
              </TouchableOpacity>
            </View>
            {shortcuts.map((shortcut) => (
              <TouchableOpacity
                key={shortcut.route}
                style={styles.shortcut}
                onPress={() => {
                  setMenuVisible(false);
                  navigate(shortcut.route);
                }}
                accessibilityRole="button"
              >
                <View style={styles.shortcutIcon}>
                  <Icon name={shortcut.icon} size={19} color={INK2} />
                </View>
                <Text style={styles.shortcutLabel}>{shortcut.label}</Text>
                <Icon name="chevron" size={17} color={MUTED} />
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    overflow: "hidden",
    backgroundColor: "#e4f7ec",
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight ?? 24 : 0,
  },
  backgroundBlob: {
    position: "absolute",
    top: -110,
    right: -120,
    width: 290,
    height: 290,
    borderRadius: 145,
    backgroundColor: "rgba(63, 211, 155, 0.13)",
  },
  scroll: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 130 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  iconButton: {
    position: "relative",
    width: 42,
    height: 42,
    borderRadius: 15,
    backgroundColor: GLASS,
    borderWidth: 1,
    borderColor: GLASS_BORDER,
    alignItems: "center",
    justifyContent: "center",
  },
  brand: { flexDirection: "row", alignItems: "center", gap: 8 },
  brandMark: {
    width: 28,
    height: 28,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: INK2,
  },
  brandName: { fontSize: 22, fontWeight: "700", color: INK, letterSpacing: -0.3 },
  notificationDot: {
    position: "absolute",
    top: 8,
    right: 9,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#f5a524",
    borderWidth: 1,
    borderColor: "#e4f7ec",
  },
  search: {
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    borderRadius: 24,
    backgroundColor: GLASS,
    borderWidth: 1,
    borderColor: GLASS_BORDER,
    marginBottom: 16,
  },
  searchHint: { flex: 1, fontSize: 13, color: MUTED },
  location: { flexDirection: "row", alignItems: "center", gap: 4 },
  locationText: { fontSize: 11, fontWeight: "600", color: INK2 },
  hero: {
    position: "relative",
    height: 148,
    justifyContent: "center",
    overflow: "hidden",
    borderRadius: 24,
    paddingHorizontal: 20,
    marginBottom: 17,
    backgroundColor: "#0f6b50",
  },
  heroCopy: { zIndex: 1, maxWidth: "64%" },
  heroEyebrow: {
    color: "rgba(255,255,255,0.82)",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
    marginBottom: 7,
  },
  heroTitle: { color: "#fff", fontSize: 23, fontWeight: "700", marginBottom: 5 },
  heroSub: { color: "rgba(255,255,255,0.82)", fontSize: 11.5, lineHeight: 16 },
  heroArt: {
    position: "absolute",
    right: -13,
    top: 0,
    bottom: 0,
    width: 154,
    alignItems: "center",
    justifyContent: "center",
  },
  heroRingOuter: {
    position: "absolute",
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.17)",
  },
  heroRingInner: {
    position: "absolute",
    width: 94,
    height: 94,
    borderRadius: 47,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  heroIcon: {
    width: 68,
    height: 68,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.13)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  heroSmallIcon: {
    position: "absolute",
    right: 17,
    bottom: 17,
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#2fcb8c",
    borderWidth: 2,
    borderColor: "#0f6b50",
  },
  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  categoryButton: { width: "19%", alignItems: "center", gap: 6 },
  categoryIcon: {
    width: 56,
    height: 56,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.5)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.85)",
  },
  categoryIconSelected: {
    backgroundColor: INK2,
    borderColor: INK2,
    shadowColor: INK2,
    shadowOpacity: 0.22,
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 5 },
    elevation: 4,
  },
  categoryIconEmergency: { backgroundColor: "rgba(255,235,232,0.75)" },
  categoryLabel: { color: INK, fontSize: 10, fontWeight: "600" },
  categoryLabelSelected: { fontWeight: "700" },
  emergencyLabel: { color: DANGER },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  sectionTitle: { color: INK, fontSize: 19, fontWeight: "700", letterSpacing: -0.2 },
  link: { color: INK2, fontSize: 12, fontWeight: "600" },
  placeRow: { gap: 12, paddingRight: 20, paddingBottom: 11 },
  placeCard: {
    position: "relative",
    width: 174,
    padding: 10,
    borderRadius: 25,
    backgroundColor: "rgba(255,255,255,0.58)",
    borderWidth: 1,
    borderColor: GLASS_BORDER,
  },
  placeTile: {
    height: 96,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  hotelTile: { backgroundColor: "#17805e" },
  clinicTile: { backgroundColor: "#d8f4e5" },
  hospitalTile: { backgroundColor: "#17805e" },
  placeTag: {
    position: "absolute",
    top: 7,
    right: 7,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
  },
  hotelTag: { backgroundColor: "#fff3dc" },
  clinicTag: { backgroundColor: "#dff6ea" },
  hospitalTag: { backgroundColor: "#e3f0ff" },
  placeTagText: { fontSize: 9, fontWeight: "700" },
  saveButton: {
    position: "absolute",
    top: 17,
    left: 17,
    zIndex: 1,
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "rgba(255,255,255,0.82)",
    alignItems: "center",
    justifyContent: "center",
  },
  placeDetails: { paddingHorizontal: 2 },
  placeName: { color: INK, fontSize: 13, fontWeight: "700", marginBottom: 3 },
  placeMeta: { color: MUTED, fontSize: 10.5, marginBottom: 10 },
  placeFooter: {
    minHeight: 31,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 5,
  },
  rating: { flexDirection: "row", alignItems: "center", gap: 3 },
  ratingText: { color: MUTED, fontSize: 9.5 },
  status: { flexDirection: "row", alignItems: "center", gap: 4 },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: "#1fb36e" },
  statusDotClosed: { backgroundColor: "#9aa8a2" },
  statusText: { color: "#0b7a52", fontSize: 9.5, fontWeight: "600" },
  statusTextClosed: { color: MUTED },
  trustCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 6,
    padding: 13,
    borderRadius: 18,
    backgroundColor: "rgba(255,255,255,0.38)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.72)",
  },
  trustIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(15,74,56,0.08)",
  },
  trustCopy: { flex: 1 },
  trustTitle: { color: INK, fontSize: 12, fontWeight: "700", marginBottom: 2 },
  trustSub: { color: MUTED, fontSize: 10.5, lineHeight: 15 },
  modalRoot: { flex: 1, justifyContent: "flex-end" },
  modalBackdrop: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(7,32,24,0.38)",
  },
  menuSheet: {
    paddingHorizontal: 20,
    paddingTop: 11,
    paddingBottom: 30,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: "#f2fbf6",
  },
  sheetHandle: {
    alignSelf: "center",
    width: 38,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(15,74,56,0.2)",
    marginBottom: 16,
  },
  menuHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
  },
  menuTitle: { color: INK, fontSize: 19, fontWeight: "700" },
  menuSubtitle: { color: MUTED, fontSize: 12, marginTop: 2 },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: GLASS,
  },
  shortcut: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    minHeight: 53,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "rgba(15,74,56,0.11)",
  },
  shortcutIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(15,74,56,0.08)",
  },
  shortcutLabel: { flex: 1, color: INK, fontSize: 13, fontWeight: "600" },
});
