import React, { forwardRef } from "react";
import {
  View,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
} from "react-native";
import { styles } from "./style";
import theme from "../../global/themes";
import { MaterialIcons, FontAwesome, AntDesign } from "@expo/vector-icons";

type IconComponent =
  | React.ComponentType<React.ComponentProps<typeof MaterialIcons>>
  | React.ComponentType<React.ComponentProps<typeof FontAwesome>>
  | React.ComponentType<React.ComponentProps<typeof AntDesign>>;

type Props = TextInputProps & {
  IconLeft?: IconComponent;
  IconRigth?: IconComponent;
  iconLeftName?: string;
  iconRigthName?: string;
  title?: string;
  onIconLeftPress?: () => void;
  onIconRigthPress?: () => void;
  iconRightLabel?: string;
};

export const Input = forwardRef<React.ComponentRef<typeof TextInput>, Props>(
  (props, ref) => {
    const {
      IconLeft,
      IconRigth,
      iconLeftName,
      iconRigthName,
      title,
      onIconLeftPress,
      onIconRigthPress,
      iconRightLabel,
      ...rest
    } = props;

    const width =
      IconLeft && IconRigth ? "80%" : IconLeft || IconRigth ? "90%" : "100%";
    const paddingLeft =
      IconLeft && IconRigth ? 0 : IconLeft || IconRigth ? 10 : 20;

    return (
      <>
        {title && <Text style={styles.titleInput}>{title}</Text>}
        <View style={[styles.boxInput, { paddingLeft }]}>
          {IconLeft && iconLeftName && (
            <TouchableOpacity
              onPress={onIconLeftPress}
              style={styles.Button}
              disabled={!onIconLeftPress}
              accessibilityElementsHidden={!onIconLeftPress}
              importantForAccessibility={onIconLeftPress ? "auto" : "no"}
              hitSlop={12}
            >
              <IconLeft
                // @ts-ignore RN icon types
                name={iconLeftName}
                size={20}
                color={theme.colors.gray}
                style={styles.Icon}
              />
            </TouchableOpacity>
          )}
          <TextInput
            ref={ref}
            style={[styles.input, { width }]}
            accessibilityLabel={title}
            {...rest}
          />
          {IconRigth && iconRigthName && (
            <TouchableOpacity
              onPress={onIconRigthPress}
              style={styles.Button}
              disabled={!onIconRigthPress}
              accessibilityRole={onIconRigthPress ? "button" : undefined}
              accessibilityLabel={iconRightLabel}
              accessibilityElementsHidden={!onIconRigthPress}
              importantForAccessibility={onIconRigthPress ? "auto" : "no"}
              hitSlop={12}
            >
              <IconRigth
                // @ts-ignore RN icon types
                name={iconRigthName}
                size={20}
                color={theme.colors.gray}
                style={styles.Icon}
              />
            </TouchableOpacity>
          )}
        </View>
      </>
    );
  },
);
Input.displayName = "Input";
