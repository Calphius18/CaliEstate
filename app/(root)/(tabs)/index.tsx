import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text className="text-lg my-10 font-rubik-bold">Welcome to CalieState</Text>
      <Link href="/sign-in">
SignIn
      </Link>
    </View>
  );
}
