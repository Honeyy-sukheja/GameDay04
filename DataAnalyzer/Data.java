package DataAnalyzer;

import java.io.*;

class WeatherRecord {
    String date;
    String city;
    int temperature;
    int humidity;
    String status;

    WeatherRecord(String date, String city, int temperature, int humidity, String status) {
        this.date = date;
        this.city = city;
        this.temperature = temperature;
        this.humidity = humidity;
        this.status = status;
    }
}

public class Data {

    public static void main(String[] args) {

        String fileName = "details.csv";
        String targetCity = "Mumbai";

        int totalValid = 0;
        WeatherRecord hottest = null;
        int sumTemp = 0;
        int countCity = 0;

        try (BufferedReader br = new BufferedReader(new FileReader(fileName))) {
            String line;
            while ((line = br.readLine()) != null) {
                String[] p = line.split(",");
                if (p.length != 5) continue;

                String date = p[0];
                String city = p[1];
                String tempStr = p[2];
                String humStr = p[3];
                String status = p[4];

                if (tempStr.equals("MISSING") || tempStr.equals("N/A") || tempStr.isEmpty())
                    continue;
                if (humStr.equals("MISSING") || humStr.equals("N/A") || humStr.isEmpty())
                    continue;

                int temp, hum;
                try {
                    temp = Integer.parseInt(tempStr);
                    hum = Integer.parseInt(humStr);
                } catch (Exception e) {
                    continue;
                }

                if (hum < 0) continue;

                totalValid++;

                if (hottest == null || temp > hottest.temperature) {
                    hottest = new WeatherRecord(date, city, temp, hum, status);
                }

                if (city.equalsIgnoreCase(targetCity)) {
                    sumTemp += temp;
                    countCity++;
                }
            }

        } catch (Exception e) {
            System.out.println("File error: " + e.getMessage());
        }

        System.out.println("Total Valid Records: " + totalValid);

        if (hottest != null) {
            System.out.println("Hottest Day: " + hottest.date + " " +
                    hottest.city + " (" + hottest.temperature + "C)");
        }

        if (countCity > 0) {
            System.out.println("Average Temp for " + targetCity + ": " + (sumTemp / countCity));
        } else {
            System.out.println("Average Temp for " + targetCity + ": 0");
        }
    }
}