import icons from "@/constants/icons";
import images from "@/constants/images";
import { login } from "@/lib/appwrite";
import { useGlobalContext } from "@/lib/globalProvider";
import { Redirect } from "expo-router";
import React from "react";
import { Alert, Dimensions, Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { height } = Dimensions.get("window"); // screen height

const SignIn = () => {

  const {refetch, loading, isLoggedIn} = useGlobalContext();

  if(!loading && isLoggedIn) return <Redirect href="/"/>

  const handleLogin = async () => {

    const result = await login();

    if(result) {
      refetch();
    } else {
      Alert.alert("Login failed", "Unable to login. Please try again.");
    }
  };

  return (
    <SafeAreaView className="bg-white h-full">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        {/* ✅ Force image to be 4/6 of screen height */}
        <Image
          source={images.onboarding}
          style={{ width: "100%", height: height * (4 / 6) }}
          resizeMode="contain"
        />

        <View className="px-10">
          <Text className="text-base text-center uppercase font-rubik text-black-200">
            Welcome To CaliEstate
          </Text>
          <Text className="text-black-300 text-3xl font-rubik-bold text-center mt-2">
            One Step Closer To {"\n"}
            <Text className="text-primary-300">A Place To Call Home</Text>
          </Text>

          <Text className="text-lg font-rubik text-black-200 text-center mt-12">
            Login To CaliEstate With Google
          </Text>

          <TouchableOpacity
            onPress={handleLogin}
            className="bg-white shadow-md shadow-zinc-300 rounded-full w-full py-4 mt-5"
          >
            <View className="flex flex-row items-center justify-center gap-3">
              <Image
                source={icons.google}
                className="w-6 h-6"
                resizeMode="contain"
              />
              <Text className="text-lg font-rubik-medium text-black-300">
                Sign In With Google
              </Text>
            </View>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default SignIn;
