import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { LineChart } from 'react-native-chart-kit';

const screenWidth = Dimensions.get('window').width;

interface GraficProps {
    dataArray: number[];
    name: string;
    subtitle: string;
}

function Grafic({ dataArray, name, subtitle }: GraficProps) {
    const data = {
        labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
        datasets: [
            {
                data: dataArray,
                color: (opacity = 1) => `rgba(134, 65, 244, ${opacity})`,
                strokeWidth: 3
            }
        ],
        legend: ['Consumo (kWh)']
    };

    const chartConfig = {
        backgroundColor: '#1E2923',
        backgroundGradientFrom: '#08130D',
        backgroundGradientTo: '#1E3A2F',
        decimalPlaces: 0,
        color: (opacity = 1) => `rgba(26, 255, 146, ${opacity})`,
        labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
        style: {
            borderRadius: 16
        },
        propsForDots: {
            r: '6',
            strokeWidth: '2',
            stroke: '#ffa726'
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{name}</Text>
            <LineChart
                data={data}
                width={screenWidth - 32}
                height={220}
                chartConfig={chartConfig}
                bezier
                style={styles.chart}
            />
            <Text style={styles.subtitle}>
                {subtitle}
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f5f5f5',
        padding: 16,
        justifyContent: 'center',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 16,
        color: '#333',
    },
    chart: {
        marginVertical: 8,
        borderRadius: 16,
    },
    subtitle: {
        fontSize: 14,
        textAlign: 'center',
        marginTop: 8,
        color: '#666',
    },
});

export default Grafic;
