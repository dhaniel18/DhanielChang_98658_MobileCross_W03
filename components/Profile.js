import React from "react";
import { View, Text } from "react-native";

export default function Profile(props) {
  return (
    <View>
      <Text>
        Halo nama aku {props.name} ! , Umur aku {props.age} :)
      </Text>
    </View>
  );
}
