import { Button } from '@/components/Button';
import EmojiList from '@/components/EmojiList';
import EmojiPicker from '@/components/EmojiPicker';
import { ImageViewer } from '@/components/ImageViewer';
import { Image as ExpoImage } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { Camera, PlusIcon, RefreshCcwIcon, SaveIcon } from 'lucide-react-native';
import React from 'react';
import { ImageSourcePropType, StyleSheet, Text, View } from "react-native";

const PlaceholderImage = require("@/assets/images/background-image.png")


export default function Index() {
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);
  const [selectedNameImage, setSelectedNameImage] = React.useState<string | null>(null);
  const [showAppOptions, setShowAppOptions] = React.useState<boolean>(false);
  const [isEmojiPickerVisible, setIsEmojiPickerVisible] = React.useState<boolean>(false);
  const [pickedEmoji, setPickedEmoji] = React.useState<ImageSourcePropType | null>(null);

  const pickImageAsync = async () => {
    let imgResult = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 1,
    });
    if (!imgResult.canceled) {
      console.log(imgResult.assets[0].uri);
      setSelectedImage(imgResult.assets[0].uri);
      setSelectedNameImage(imgResult.assets[0].fileName || null);
      setShowAppOptions(true);
    } else {
      console.log('You did not select any image.');
    }
  }

  class Handler {
    static onReset() {
      setShowAppOptions(false);
      setSelectedImage(null);
      setSelectedNameImage(null);
      setPickedEmoji(null);
    }
    static onAddSticker() {
      console.log("Add sticker");
      setIsEmojiPickerVisible(true);
    }

    static onCloseEmojiPicker() {
      setIsEmojiPickerVisible(false);
    }

    static onSaveImageAsync = async () => {
      console.log("Save image");
    }
  }



  return (
    <View
      style={style.container}
    >
      <Text style={style.text}>{`Home screen - ${selectedNameImage || 'No image selected'}`}</Text>
      <View style={style.imageContainer}>
        <ImageViewer imgSource={PlaceholderImage} selectedImage={selectedImage} />
        {pickedEmoji && (
          <ExpoImage
            source={pickedEmoji}
            style={style.pickedEmoji}
          />
        )}
      </View>
      {showAppOptions
        ? <View style={style.optionsRow}>
          <Button theme='icon' label='refresh' icon={RefreshCcwIcon} onPress={() => Handler.onReset()} />
          <Button theme='circle' icon={PlusIcon} onPress={() => Handler.onAddSticker()} />
          <Button theme='icon' label='Save' icon={SaveIcon} onPress={() => Handler.onSaveImageAsync()} />
        </View>
        : (<View style={style.footerContainer}>
          <Button label="Choose a photo" theme="primary" onPress={pickImageAsync}
            icon={Camera}
          />
          <Button label='Use this photo' theme='link' onPress={() => { }}
          />
        </View>)}
      <EmojiPicker isVisible={isEmojiPickerVisible}
        onClose={() => Handler.onCloseEmojiPicker()}>
        <EmojiList onSelectedEmoji={(emoji) => {
          setPickedEmoji(emoji);
          setIsEmojiPickerVisible(false);
        }} onCloseModal={() => Handler.onCloseEmojiPicker()} />
      </EmojiPicker>
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#fff',
    marginBottom: 20,
  },
  imageContainer: {
    flex: 1,
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerContainer: {
    flex: 1 / 3,
    alignItems: 'center',
  },
  optionsContainer: {
    position: 'absolute',
    bottom: 80,
  },
  optionsRow: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    flexDirection: 'row',
    marginVertical: 30,
  },
  pickedEmoji: {
    width: 40,
    height: 40,
    position: 'absolute',
    top: '25%',
    left: '50%',
    marginLeft: -40,
  },

})
