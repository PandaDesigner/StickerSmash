import { Tabs } from 'expo-router';
import { House, HousePlus, NotepadText, StickyNote } from 'lucide-react-native';

export default function TabsLayout() {
    return <Tabs
        screenOptions={{
            tabBarActiveTintColor: '#ffd33d',
            headerStyle: {
                backgroundColor: '#25292e'
            },
            headerShadowVisible: false,
            headerTintColor: '#fff',
            tabBarStyle: {
                backgroundColor: '#25292e'
            }
        }}
    >
        <Tabs.Screen
            name="index"
            options={{
                title: 'Home',
                tabBarLabel: 'Home',
                tabBarIcon: ({ color, focused }) => {
                    return (
                        <>{
                            focused
                                ? <HousePlus color={color} />
                                : <House color={color} />
                        }</>
                    )
                }
            }}
        />
        <Tabs.Screen
            name="about"
            options={{
                title: 'About',
                tabBarLabel: 'About',
                tabBarIcon: ({ color, focused }) => {
                    return (
                        <>{
                            focused
                                ? <NotepadText color={color} />
                                : <StickyNote color={color} />
                        }</>
                    )
                }
            }}
        />
    </Tabs>
}